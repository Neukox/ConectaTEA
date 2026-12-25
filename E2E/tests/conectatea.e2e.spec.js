import { test, expect } from '@playwright/test'
import pg from 'pg'

const API = process.env.E2E_API_URL || 'http://127.0.0.1:3000/api'
const PASSWORD = 'ConectaTEA-E2E-2026!'
const { Client } = pg
const seededManagerLinks = []

async function withDatabase(action) {
  const client = new Client({
    connectionString: process.env.E2E_DATABASE_URL,
  })
  await client.connect()
  try {
    return await action(client)
  } finally {
    await client.end()
  }
}

async function seedAuthorizedManager(managerUserId, childId) {
  const result = await withDatabase((client) => client.query(
    `INSERT INTO vinculos_responsaveis_criancas
       (responsavel_id, crianca_id, principal, status, data_vinculo, papel)
     VALUES ($1, $2, true, 'VINCULADO', now(), 'RESPONSAVEL_GESTOR')
     RETURNING id`,
    [managerUserId, childId],
  ))
  const linkId = Number(result.rows[0].id)
  seededManagerLinks.push(linkId)
  return linkId
}

test.afterEach(async () => {
  if (seededManagerLinks.length === 0) return
  const ownedIds = seededManagerLinks.splice(0)
  await withDatabase((client) => client.query(
    'DELETE FROM vinculos_responsaveis_criancas WHERE id = ANY($1::bigint[])',
    [ownedIds],
  ))
})

function id() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

async function register(page, name, email, role) {
  await page.goto('/')
  await api(page, '/auth/csrf')
  const created = await api(page, '/users/register', 'POST', {
    name,
    email,
    password: PASSWORD,
    tipo: role,
  })
  expect(created.status).toBe(201)
}

async function login(page, email, role) {
  await page.goto('/')
  await api(page, '/auth/csrf')
  const session = await api(page, '/auth/login', 'POST', { email, password: PASSWORD })
  expect(session.status).toBe(200)
  expect(session.json.user.tipo).toBe(role)
  await api(page, '/auth/csrf')
}

async function api(page, path, method = 'GET', body) {
  return page.evaluate(
    async ({ API, path, method, body }) => {
      const headers = { 'Content-Type': 'application/json' }
      const csrf = document.cookie.split('; ').find((item) => item.startsWith('XSRF-TOKEN='))
      if (method !== 'GET' && csrf) {
        headers['X-XSRF-TOKEN'] = decodeURIComponent(csrf.split('=').slice(1).join('='))
      }
      const response = await fetch(`${API}${path}`, {
        method,
        credentials: 'include',
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      })
      const text = await response.text()
      let json = null
      try {
        json = text ? JSON.parse(text) : null
      } catch {}
      return { status: response.status, json }
    },
    { API, path, method, body },
  )
}

function ymd(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// As telas novas ainda não chamam esta API: por isso o fluxo usa o navegador só como cliente HTTP,
// com cookies, CORS e CSRF reais. As telas são conferidas em telas.e2e.spec.js.
test('fluxo principal da API Java + PostgreSQL no navegador', async ({ browser }) => {
  test.setTimeout(180_000)
  const run = id()
  const profissional = {
    nome: `Profissional E2E ${run}`,
    email: `prof-${run}@example.test`,
  }
  const responsavel = {
    nome: `Responsavel E2E ${run}`,
    email: `resp-${run}@example.test`,
  }
  const gestor = {
    nome: `Responsavel Gestor E2E ${run}`,
    email: `gestor-${run}@example.test`,
  }
  const intruso = {
    nome: `Responsavel IDOR ${run}`,
    email: `idor-${run}@example.test`,
  }
  const outroProfissional = {
    nome: `Profissional B ${run}`,
    email: `prof2-${run}@example.test`,
  }

  const nomeCrianca = `Crianca E2E ${run}`
  const tituloMeta = `Meta E2E ${run}`
  const descricaoSessao = `Sessao E2E ${run}`

  const profContext = await browser.newContext()
  const profPage = await profContext.newPage()

  await register(profPage, profissional.nome, profissional.email, 'PROFISSIONAL')
  await login(profPage, profissional.email, 'PROFISSIONAL')

  const me = await api(profPage, '/auth/me')
  expect(me.status).toBe(200)
  expect(me.json.user.tipo).toBe('PROFISSIONAL')

  const local = await api(profPage, '/profissionais/me/locais-atendimento', 'POST', {
    nome: `Clinica E2E ${run}`,
    cidade: 'Salvador',
  })
  expect(local.status).toBe(201)
  const network = await api(profPage, '/profissionais/me/redes-sociais', 'POST', {
    tipo: 'LinkedIn',
    url: `https://example.test/${run}`,
  })
  expect(network.status).toBe(201)
  const locals = await api(profPage, '/profissionais/me/locais-atendimento')
  expect(locals.json.map((item) => item.nome)).toContain(`Clinica E2E ${run}`)
  const networks = await api(profPage, '/profissionais/me/redes-sociais')
  expect(networks.json.map((item) => item.tipo)).toContain('LinkedIn')

  const childCreated = await api(profPage, '/criancas', 'POST', {
    nome: nomeCrianca,
    dataNascimento: '2018-01-15',
    genero: 'Masculino',
    diagnostico: 'TEA - Transtorno do Espectro Autista',
    responsavelPendente: {
      nome: responsavel.nome,
      telefone: '71999999999',
      email: responsavel.email,
      parentesco: 'PAI',
    },
  })
  expect(childCreated.status).toBe(201)
  const childId = childCreated.json.crianca.id

  const gestorContext = await browser.newContext()
  const gestorPage = await gestorContext.newPage()
  await register(gestorPage, gestor.nome, gestor.email, 'RESPONSAVEL')
  await login(gestorPage, gestor.email, 'RESPONSAVEL')
  const gestorMe = await api(gestorPage, '/auth/me')
  expect(gestorMe.status).toBe(200)
  await seedAuthorizedManager(gestorMe.json.user.id, childId)

  const inicio = new Date()
  const fim = new Date()
  fim.setDate(fim.getDate() + 30)
  const metaCreated = await api(profPage, '/metas', 'POST', {
    titulo: tituloMeta,
    descricao: 'Meta criada pelo E2E.',
    categoria: 'COMUNICACAO',
    prioridade: 'MEDIA',
    dataInicio: ymd(inicio),
    dataFim: ymd(fim),
    criancaId: childId,
  })
  expect(metaCreated.status).toBe(201)
  const metaBody = metaCreated.json
  expect(metaBody.criancaId).toBe(childId)

  const sharedAnnotationText = `Anotacao compartilhada E2E ${run}`
  const privateAnnotationText = `Anotacao privada E2E ${run}`
  const sharedAnnotation = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    titulo: `Registro compartilhado ${run}`,
    conteudo: sharedAnnotationText,
    visibilidade: 'COMPARTILHADA',
  })
  expect(sharedAnnotation.status).toBe(201)

  const privateAnnotation = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    conteudo: privateAnnotationText,
    visibilidade: 'PRIVADA',
  })
  expect(privateAnnotation.status).toBe(201)

  const temporaryAnnotation = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    conteudo: `Anotacao temporaria E2E ${run}`,
    visibilidade: 'PRIVADA',
  })
  expect(temporaryAnnotation.status).toBe(201)
  const updatedAnnotation = await api(profPage, `/criancas/${childId}/anotacoes/${temporaryAnnotation.json.id}`, 'PUT', {
    conteudo: `Anotacao temporaria atualizada E2E ${run}`,
    visibilidade: 'COMPARTILHADA',
  })
  expect(updatedAnnotation.status).toBe(200)
  expect(updatedAnnotation.json.visibilidade).toBe('COMPARTILHADA')
  // Regra aprovada: anotação compartilhada não admite exclusão comum (Contexto.md §8)
  const deleteSharedForbidden = await api(profPage, `/criancas/${childId}/anotacoes/${temporaryAnnotation.json.id}`, 'DELETE')
  expect(deleteSharedForbidden.status).toBe(409)
  expect(deleteSharedForbidden.json.code).toBe('SHARED_NOTE_PRESERVED')
  // Para deleção válida: anotação privada pode ser excluída pelo autor
  const deletableAnnotation = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    titulo: `Anotacao privada ${run}`,
    conteudo: `Anotacao para deletar E2E ${run}`,
    temas: 'e2e,privada',
    visibilidade: 'PRIVADA',
  })
  expect(deletableAnnotation.status).toBe(201)
  const deletedAnnotation = await api(profPage, `/criancas/${childId}/anotacoes/${deletableAnnotation.json.id}`, 'DELETE')
  expect(deletedAnnotation.status).toBe(204)

  const progress = await api(profPage, `/metas/${metaBody.id}/progresso`, 'PATCH', {
    progresso: 50,
    descricao: 'Atualizacao E2E',
  })
  expect(progress.status).toBe(200)
  expect(progress.json.progresso).toBe(50)

  const future = new Date(Date.now() + 86400000)
  const offset = -future.getTimezoneOffset()
  const sign = offset >= 0 ? '+' : '-'
  const abs = Math.abs(offset)
  const zone = `${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`

  const session = await api(profPage, '/sessoes', 'POST', {
    criancaId: childId,
    tipo: 'TERAPIA_INDIVIDUAL',
    dataHora: `${ymd(future)}T10:00:00${zone}`,
    duracao: 60,
    descricao: descricaoSessao,
    observacoes: 'Criada no E2E',
  })
  expect(session.status).toBe(201)

  const sessions = await api(profPage, '/sessoes')
  expect(sessions.status).toBe(200)
  expect(JSON.stringify(sessions.json)).toContain(descricaoSessao)

  const tokenCreated = await api(profPage, `/criancas/${childId}/tokens-vinculo`, 'POST')
  expect(tokenCreated.status).toBe(200)
  const token = tokenCreated.json
  expect(token.codigo).toBeTruthy()

  const logout = await api(profPage, '/auth/logout', 'POST')
  expect(logout.status).toBe(200)

  const respContext = await browser.newContext()
  const respPage = await respContext.newPage()
  await register(respPage, responsavel.nome, responsavel.email, 'RESPONSAVEL')
  await login(respPage, responsavel.email, 'RESPONSAVEL')

  const preview = await api(respPage, `/vinculos/tokens/${encodeURIComponent(token.codigo)}/preview`)
  expect(preview.status).toBe(200)
  const withoutConsent = await api(respPage, '/vinculos/confirmar', 'POST', {
    codigo: token.codigo,
    consentimentoAceito: false,
  })
  expect(withoutConsent.status).toBe(400)
  const confirmed = await api(respPage, '/vinculos/confirmar', 'POST', {
    codigo: token.codigo,
    consentimentoAceito: true,
  })
  expect(confirmed.status).toBe(200)
  const linkRequest = confirmed.json
  expect(linkRequest).toMatchObject({ criancaId: childId, status: 'PENDENTE' })
  expect(linkRequest.solicitacaoId).toBeTruthy()
  expect((await api(respPage, `/criancas/${childId}`)).status).toBe(403)

  const selfApproval = await api(
    respPage,
    `/vinculos/criancas/${childId}/solicitacoes/${linkRequest.solicitacaoId}`,
    'PATCH',
    { aprovar: true },
  )
  expect(selfApproval.status).toBe(403)
  await login(profPage, profissional.email, 'PROFISSIONAL')
  const professionalApproval = await api(
    profPage,
    `/vinculos/criancas/${childId}/solicitacoes/${linkRequest.solicitacaoId}`,
    'PATCH',
    { aprovar: true },
  )
  expect(professionalApproval.status).toBe(403)

  const pendingAnnotation = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    conteudo: `Atualizacao durante solicitacao pendente ${run}`,
    visibilidade: 'COMPARTILHADA',
  })
  expect(pendingAnnotation.status).toBe(201)
  expect((await api(respPage, '/notificacoes/nao-lidas/count')).json.count).toBe(0)

  const commonGuardianContext = await browser.newContext()
  const commonGuardianPage = await commonGuardianContext.newPage()
  const commonGuardian = {
    nome: `Responsavel Comum E2E ${run}`,
    email: `comum-${run}@example.test`,
  }
  await register(commonGuardianPage, commonGuardian.nome, commonGuardian.email, 'RESPONSAVEL')
  await login(commonGuardianPage, commonGuardian.email, 'RESPONSAVEL')
  const commonGuardianMe = await api(commonGuardianPage, '/auth/me')
  const commonLinkId = await withDatabase(async (client) => {
    const result = await client.query(
      `INSERT INTO vinculos_responsaveis_criancas
         (responsavel_id, crianca_id, principal, status, data_vinculo, papel)
       VALUES ($1, $2, false, 'VINCULADO', now(), 'RESPONSAVEL') RETURNING id`,
      [commonGuardianMe.json.user.id, childId],
    )
    return Number(result.rows[0].id)
  })
  seededManagerLinks.push(commonLinkId)
  const commonApproval = await api(
    commonGuardianPage,
    `/vinculos/criancas/${childId}/solicitacoes/${linkRequest.solicitacaoId}`,
    'PATCH',
    { aprovar: true },
  )
  expect(commonApproval.status).toBe(403)
  await commonGuardianContext.close()

  const approval = await api(
    gestorPage,
    `/vinculos/criancas/${childId}/solicitacoes/${linkRequest.solicitacaoId}`,
    'PATCH',
    { aprovar: true },
  )
  expect(approval.status).toBe(200)
  expect(approval.json.status).toBe('APROVADA')
  expect((await api(respPage, `/criancas/${childId}`)).status).toBe(200)

  const childStatus = await api(gestorPage, `/criancas/${childId}/estado`, 'PATCH', {
    status: 'EM_ACOMPANHAMENTO',
    motivo: 'Classificação inicial validada no E2E',
  })
  expect(childStatus.status).toBe(200)

  const selfTransfer = await api(
    gestorPage,
    `/criancas/${childId}/circulo/gestao`,
    'PATCH',
    { responsavelUsuarioId: gestorMe.json.user.id },
  )
  expect(selfTransfer.status).toBe(409)
  expect(selfTransfer.json.code).toBe('CANNOT_TRANSFER_TO_SELF')

  const legacyManagerLeave = await api(gestorPage, `/vinculos/criancas/${childId}`, 'DELETE')
  expect(legacyManagerLeave.status).toBe(409)
  expect(legacyManagerLeave.json.code).toBe('LAST_MANAGER')

  const circleManagerLeave = await api(gestorPage, `/criancas/${childId}/circulo/membros/me`, 'DELETE')
  expect(circleManagerLeave.status).toBe(409)
  expect(circleManagerLeave.json.code).toBe('LAST_MANAGER')

  const notificationAnnotation = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    conteudo: `Atualizacao compartilhada para notificacao ${run}`,
    visibilidade: 'COMPARTILHADA',
  })
  expect(notificationAnnotation.status).toBe(201)

  const authorNotificationCount = await api(profPage, '/notificacoes/nao-lidas/count')
  expect(authorNotificationCount.status).toBe(200)
  expect(authorNotificationCount.json.count).toBe(0)

  const guardianNotificationCount = await api(respPage, '/notificacoes/nao-lidas/count')
  expect(guardianNotificationCount.status).toBe(200)
  expect(guardianNotificationCount.json.count).toBe(1)
  const notifications = await api(respPage, '/notificacoes')
  expect(notifications.status).toBe(200)
  expect(JSON.stringify(notifications.json)).toMatch(/adicionou uma nova anotação compartilhada/)
  expect((await api(respPage, '/notificacoes/lidas', 'PATCH')).status).toBe(200)
  expect((await api(respPage, '/notificacoes/nao-lidas/count')).json.count).toBe(0)

  const editedShared = await api(profPage,
    `/criancas/${childId}/anotacoes/${notificationAnnotation.json.id}`, 'PUT', {
      conteudo: `Atualizacao compartilhada editada ${run}`,
      visibilidade: 'COMPARTILHADA',
      motivoCorrecao: 'Correcao de teste E2E',
    })
  expect(editedShared.status).toBe(200)

  // Regra: compartilhada não volta a privada
  const sharedToPrivateForbidden = await api(profPage,
    `/criancas/${childId}/anotacoes/${notificationAnnotation.json.id}`, 'PUT', {
      conteudo: `Tentativa de privatizar ${run}`,
      visibilidade: 'PRIVADA',
    })
  expect(sharedToPrivateForbidden.status).toBe(409)
  expect(sharedToPrivateForbidden.json.code).toBe('SHARED_NOTE_IMMUTABLE_VISIBILITY')

  // Compartilhamento válido: PRIVADA -> COMPARTILHADA
  const privateToSharedBase = await api(profPage, `/criancas/${childId}/anotacoes`, 'POST', {
    titulo: `Compartilhamento E2E ${run}`,
    conteudo: `Base privada para compartilhar ${run}`,
    temas: 'e2e,compartilhamento',
    visibilidade: 'PRIVADA',
  })
  expect(privateToSharedBase.status).toBe(201)
  const privateToShared = await api(profPage,
    `/criancas/${childId}/anotacoes/${privateToSharedBase.json.id}`, 'PUT', {
      conteudo: `Agora compartilhada com cuidado ${run}`,
      visibilidade: 'COMPARTILHADA',
    })
  expect(privateToShared.status).toBe(200)

  // Contagem: 1 editedShared + 1 privateToShared (anotation criada antes do vinculo não gera notif)
  const guardianAnnotationsBefore = await api(respPage, '/notificacoes/nao-lidas/count')
  expect(guardianAnnotationsBefore.status).toBe(200)
  expect(guardianAnnotationsBefore.json.count).toBe(2)
  const readAllNotifications = await api(respPage, '/notificacoes/lidas', 'PATCH')
  expect(readAllNotifications.status).toBe(200)
  expect(readAllNotifications.json.updated).toBe(2)
  expect((await api(respPage, '/notificacoes/nao-lidas/count')).json.count).toBe(0)

  const guardianAnnotations = await api(respPage, `/criancas/${childId}/anotacoes`)
  expect(guardianAnnotations.status).toBe(200)
  expect(guardianAnnotations.json.map((item) => item.conteudo)).toContain(sharedAnnotationText)
  expect(guardianAnnotations.json.map((item) => item.conteudo)).not.toContain(privateAnnotationText)
  expect(guardianAnnotations.json.every((item) => item.isAutor === false)).toBe(true)

  const dashboardResp = await api(respPage, '/dashboard/responsavel')
  expect(dashboardResp.status).toBe(200)
  expect(dashboardResp.json.totalCriancas).toBe(1)
  expect(dashboardResp.json.metasAtivas).toBeGreaterThanOrEqual(1)

  const replay = await api(respPage, `/vinculos/tokens/${encodeURIComponent(token.codigo)}/preview`)
  expect(replay.status).toBe(410)

  const intrusoContext = await browser.newContext()
  const intrusoPage = await intrusoContext.newPage()
  await register(intrusoPage, intruso.nome, intruso.email, 'RESPONSAVEL')
  await login(intrusoPage, intruso.email, 'RESPONSAVEL')
  const denied = await api(intrusoPage, `/criancas/${childId}`)
  expect(denied.status).toBe(403)
  await intrusoContext.close()

  const prof2Context = await browser.newContext()
  const prof2Page = await prof2Context.newPage()
  await register(prof2Page, outroProfissional.nome, outroProfissional.email, 'PROFISSIONAL')
  await login(prof2Page, outroProfissional.email, 'PROFISSIONAL')
  const prof2 = await api(prof2Page, '/profissionais/me')
  expect(prof2.status).toBe(200)

  await login(profPage, profissional.email, 'PROFISSIONAL')
  const found = await api(profPage, `/profissionais?search=${encodeURIComponent(outroProfissional.nome)}`)
  expect(found.status).toBe(200)
  expect(found.json.map((item) => item.name)).toContain(outroProfissional.nome)
  const connectionCreated = await api(profPage, '/conexoes', 'POST', { destinatarioId: prof2.json.id })
  expect(connectionCreated.status).toBe(201)
  const connection = connectionCreated.json
  expect(connection.destinatarioId).toBe(prof2.json.id)

  const accepted = await api(prof2Page, `/conexoes/${connection.id}/responder`, 'PUT', { status: 'ACEITO' })
  expect(accepted.status).toBe(200)
  expect(accepted.json.status).toBe('ACEITO')

  const dashboardProf = await api(profPage, '/dashboard/profissional')
  expect(dashboardProf.status).toBe(200)
  expect(dashboardProf.json.totalCriancas).toBeGreaterThanOrEqual(1)
  expect(dashboardProf.json.profissionaisAtivos).toBeGreaterThanOrEqual(1)

  const linkedChildren = await api(respPage, '/vinculos/me')
  expect(linkedChildren.json.map((item) => item.nome)).toContain(nomeCrianca)
  const unlink = await api(respPage, `/vinculos/criancas/${childId}`, 'DELETE')
  expect(unlink.status).toBe(204)
  expect((await api(respPage, '/vinculos/me')).json).toHaveLength(0)

  const afterUnlink = await api(respPage, `/criancas/${childId}`)
  expect(afterUnlink.status).toBe(403)

  await prof2Context.close()
  await gestorContext.close()
  await respContext.close()
  await profContext.close()
})
