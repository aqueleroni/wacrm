export const settings = {
  title: 'Configurações',
  subtitle:
    'Tudo em um só lugar — sua conta e seu ambiente de trabalho. Escolha uma seção para gerenciar.',
  rail: {
    ariaLabel: 'Seções de configurações',
    groups: {
      account: 'Conta',
      workspace: 'Ambiente de trabalho',
    },
  },
  sections: {
    overview: 'Visão geral',
    profile: 'Seu perfil',
    security: 'Login e segurança',
    appearance: 'Aparência',
    whatsapp: 'WhatsApp',
    templates: 'Modelos',
    quickReplies: 'Respostas rápidas',
    inbox: 'Caixa de entrada',
    fields: 'Campos e tags',
    deals: 'Negócios e moeda',
    members: 'Membros da equipe',
    api: 'Chaves de API',
  },
  overview: {
    yourAccount: 'Sua conta',
    loading: 'Carregando…',
    whatsapp: {
      notSetup: 'Ainda não configurado',
      connected: 'Conectado',
      needsReconnect: 'Precisa reconectar',
    },
    members: {
      viewTeam: 'Ver membros da equipe',
      count: '{count} membro',
      count_plural: '{count} membros',
      pendingInvite: '{count} convite pendente',
      pendingInvites: '{count} convites pendentes',
    },
    templates: {
      manage: 'Gerenciar modelos de mensagem',
      count: '{count} modelo',
      count_plural: '{count} modelos',
      pendingReview: '{count} aguardando revisão',
    },
    fields: {
      summary: 'Tags e campos personalizados',
      tagsAndFields: '{tags} tag · {fields} campo personalizado',
      tagsAndFields_plural: '{tags} tags · {fields} campos personalizados',
    },
    appearance: {
      subtitle: 'Modo {mode} · destaque {theme}',
    },
  },
  appearance: {
    title: 'Aparência',
    description:
      'Personalize a marca da conta (nome, logo, cor de destaque) e defina o modo e o tema de destaque neste dispositivo.',
    mode: {
      title: 'Modo',
      ariaLabel: 'Modo de cor',
      light: 'Claro',
      lightDescription: 'Superfícies claras, texto escuro.',
      dark: 'Escuro',
      darkDescription: 'O padrão — confortável para os olhos.',
      useMode: 'Usar modo {mode}',
    },
    accent: {
      title: 'Cor de destaque',
      selected: 'Selecionado',
      active: 'Ativo',
      useTheme: 'Usar tema {name}',
    },
    themes: {
      violet: {
        name: 'Violeta',
        tagline: 'O padrão — confiante e levemente ousado.',
      },
      emerald: {
        name: 'Esmeralda',
        tagline: 'Tom de crescimento, lembra mensagens sem copiar o verde do WhatsApp.',
      },
      cobalt: {
        name: 'Cobalto',
        tagline: 'Azul B2B limpo — calmo e profissional.',
      },
      amber: {
        name: 'Âmbar',
        tagline: 'Quente e acolhedor — ideal para equipes pequenas.',
      },
      rose: {
        name: 'Rosa',
        tagline: 'Ousado e moderno — D2C, criadores, lifestyle.',
      },
    },
    branding: {
      title: 'Marca e white-label',
      description:
        'Personalize a aparência do app para todos nesta conta. Logo e nome aparecem na sidebar; a cor de destaque substitui os temas predefinidos abaixo.',
      nameLabel: 'Nome do sistema',
      logoLabel: 'Logo',
      uploadLogo: 'Enviar logo',
      removeLogo: 'Remover logo',
      logoHint: 'PNG, JPG, WebP, GIF ou SVG. Até 2 MB. Exibida em branco sobre o fundo colorido.',
      colorLabel: 'Cor de destaque',
      pickColor: 'Escolher cor',
      clearColor: 'Limpar',
      colorHint:
        'Aplica-se a botões, links e destaques para toda a equipe. Deixe vazio para usar os temas abaixo.',
      previewHint: 'Prévia da marca na sidebar',
      resetDefaults: 'Restaurar padrões',
      adminOnly: 'Somente admins e proprietários podem alterar a marca da conta.',
      toast: {
        saved: 'Marca salva.',
        saveFailed: 'Falha ao salvar marca.',
        uploadFailed: 'Falha ao enviar logo.',
        nameTooLong: 'O nome deve ter no máximo 60 caracteres.',
        invalidColor: 'Informe uma cor hex válida (ex.: #7c3aed).',
      },
    },
  },
  profile: {
    title: 'Seu perfil',
    description:
      'Como você aparece no app. Seu avatar e nome aparecem no cabeçalho, menu lateral e onde seus colegas veem você.',
    fullName: 'Nome completo',
    displayName: 'Nome de exibição',
    email: 'Endereço de e-mail',
    emailPending: 'Verifique sua caixa de entrada para confirmar o novo endereço.',
    emailConfirmBoth:
      'Verifique a caixa de entrada de {oldEmail} e {newEmail} — ambos precisam confirmar antes da alteração.',
    avatar: 'Foto de perfil',
    uploadPhoto: 'Enviar foto',
    changePhoto: 'Alterar foto',
    removePhoto: 'Remover foto',
    avatarHint: 'PNG, JPG, WebP ou GIF. Até 2 MB.',
    placeholderName: 'Ada Lovelace',
    accountDetails: 'Detalhes da conta',
    role: 'Perfil',
    joined: 'Entrou em',
    userId: 'ID do usuário',
    loadingProfile: 'Carregando seu perfil…',
    saveChanges: 'Salvar alterações',
    errors: {
      unsupportedImage: 'Tipo de imagem não suportado',
      unsupportedImageHint: 'Use PNG, JPG, WebP ou GIF.',
      imageTooLarge: 'Imagem muito grande',
      imageTooLargeHint: 'Máximo de 2 MB.',
      invalidEmail: 'Informe um endereço de e-mail válido',
      displayNameRequired: 'Nome de exibição é obrigatório',
      saveFailed: 'Falha ao salvar',
      emailChangeFailed: 'Falha ao alterar e-mail: {message}',
    },
    success: {
      saved: 'Perfil salvo',
      savedEmailPending:
        'Perfil salvo — verifique seu e-mail para confirmar o endereço',
      avatarRemoved: 'Avatar removido',
    },
  },
  security: {
    title: 'Login e segurança',
    description:
      'Altere sua senha e saia dos seus dispositivos. Isso mantém sua conta segura.',
  },
  password: {
    title: 'Senha',
    description:
      'Use pelo menos {min} caracteres. Você permanecerá conectado neste dispositivo após a alteração.',
    current: 'Senha atual',
    new: 'Nova senha',
    confirm: 'Confirmar nova senha',
    update: 'Atualizar senha',
    updating: 'Atualizando…',
    errors: {
      noEmail: 'Não é possível alterar a senha sem um e-mail atual',
      tooShort: 'A senha deve ter pelo menos {min} caracteres',
      mismatch: 'A nova senha e a confirmação não coincidem',
      wrongCurrent: 'Senha atual incorreta',
      updateFailed: 'Falha ao atualizar senha: {message}',
    },
    success: {
      updated: 'Senha atualizada',
    },
  },
  sessions: {
    title: 'Sessões ativas',
    description:
      'Saia de todos os dispositivos em que você está conectado — incluindo este. Útil se perdeu um notebook ou compartilhou sua senha.',
    signOutAll: 'Sair de todos os dispositivos',
    dialog: {
      title: 'Sair de todos os lugares?',
      description:
        'Todos os dispositivos conectados a esta conta serão desconectados e precisarão entrar novamente. Você será redirecionado para a página de login.',
      confirm: 'Sair de todos os lugares',
    },
    errors: {
      signOutFailed: 'Falha ao sair: {message}',
    },
  },
  browserNotifications: {
    title: 'Notificações do navegador',
    description:
      'Receba um alerta na área de trabalho a cada nova mensagem de cliente, mesmo em outra página. Salvo neste dispositivo.',
    toggleLabel: 'Avisar-me sobre novas mensagens de clientes',
    toggleDesc: 'Funciona só enquanto o app estiver aberto em uma aba.',
    statusGranted: 'Permitido pelo seu navegador.',
    statusDefault: 'Ao ativar, o navegador pedirá permissão.',
    statusDenied: 'Bloqueado nas configurações do navegador',
    deniedHint:
      'Permita notificações para este site nas configurações do navegador (geralmente o cadeado ao lado da barra de endereço) e recarregue a página.',
    unsupported: 'Este navegador não oferece notificações na área de trabalho.',
    sendTest: 'Enviar notificação de teste',
    testTitle: 'Notificação de teste',
    testBody:
      'As notificações estão funcionando. Novas mensagens de clientes aparecerão assim.',
    permissionDeniedToast: 'Seu navegador bloqueou as notificações',
    labels: {
      fallbackTitle: 'Nova mensagem',
      image: '📷 Foto',
      audio: '🎤 Mensagem de voz',
      video: '🎬 Vídeo',
      document: '📄 Documento',
      location: '📍 Localização',
      template: '📋 Modelo',
    },
  },
  members: {
    title: 'Membros da equipe',
    description: 'Convide colegas e gerencie perfis de acesso.',
    invite: 'Convidar membro',
    pending: 'Convites pendentes',
    remove: 'Remover membro',
    changeRole: 'Alterar perfil',
    inviteDialog: {
      title: 'Convidar um colega',
      description:
        'Gere um link de convite único. Compartilhe via WhatsApp, Slack ou qualquer canal — sem serviço de e-mail.',
      role: 'Perfil',
      validFor: 'Link válido por',
      label: 'Rótulo',
      labelOptional: '(opcional)',
      labelPlaceholder: 'ex.: Sara — equipe de suporte',
      labelHint: 'Ajuda a lembrar para quem você enviou o link na lista abaixo.',
      expiry: {
        oneDay: '1 dia',
        sevenDays: '7 dias',
        thirtyDays: '30 dias',
      },
      roleDescriptions: {
        admin:
          'Pode convidar colegas, gerenciar configurações, enviar mensagens e editar dados.',
        agent:
          'Pode usar inbox, contatos, disparos, automações e fluxos. Sem acesso a configurações ou membros.',
        viewer: 'Acesso somente leitura em todas as páginas. Não pode enviar nem editar.',
      },
      generate: 'Gerar link',
      created: {
        title: 'Convite criado',
        description:
          'Compartilhe este link com seu novo colega. Ele poderá se cadastrar (ou entrar) e participar da conta como {role}. O link é válido por {days} dia.',
        description_plural:
          'Compartilhe este link com seu novo colega. Ele poderá se cadastrar (ou entrar) e participar da conta como {role}. O link é válido por {days} dias.',
        linkLabel: 'Link do convite',
        saveWarning:
          'Salve este link agora. Nunca armazenamos o texto em claro — ao fechar este diálogo, a URL desaparece. Para reenviar, revogue este convite e crie um novo.',
        whatsappShare: 'Enviar via WhatsApp',
        whatsappMessage:
          'Entre em {account} no wacrm usando este link (válido por {days} dias): {url}',
        accountFallback: 'nossa conta wacrm',
      },
      done: 'Concluído',
      errors: {
        labelTooLong: 'O rótulo deve ter no máximo {max} caracteres',
        createFailed: 'Falha ao criar convite',
      },
      success: {
        copied: 'Link do convite copiado',
        clipboardBlocked: 'Área de transferência bloqueada — copie o link manualmente',
      },
    },
    toast: {
      loadMembersFailed: 'Falha ao carregar membros',
      loadInvitationsFailed: 'Falha ao carregar convites',
      networkError: 'Não foi possível conectar ao servidor',
      updateRoleFailed: 'Falha ao atualizar perfil',
      roleUpdated: '{name} atualizado para {role}',
      removeFailed: 'Falha ao remover membro',
      memberRemoved: '{name} removido',
      revokeFailed: 'Falha ao revogar convite',
      invitationRevoked: 'Convite revogado',
    },
  },
  inbox: {
    title: 'Caixa de entrada',
    description: 'Como o painel mede o tempo de resposta da sua equipe.',
    replyTarget: 'Meta de tempo de resposta',
    replyTargetDesc:
      'O painel destaca conversas que esperam mais do que isso pela primeira resposta e compara a mediana de resposta da equipe com essa meta.',
    minutesLabel: 'Minutos',
    hint: 'Um número inteiro de 1 a 1440 (24 horas).',
    invalid: 'Informe um número inteiro de 1 a 1440.',
    adminOnlyHint: 'Só administradores da conta podem alterar a meta de tempo de resposta.',
    save: 'Salvar',
    saving: 'Salvando...',
    saveFailed: 'Não foi possível salvar a meta de tempo de resposta',
    saveSuccess: 'Meta de tempo de resposta atualizada',
    loadFailed: 'Não foi possível carregar a meta de tempo de resposta',
  },
  quickReplies: {
    title: 'Respostas rápidas',
    description:
      'Trechos reutilizáveis — texto simples ou mensagem interativa salva — que agentes podem inserir no compositor da caixa de entrada.',
    newButton: 'Nova resposta rápida',
    empty: 'Nenhuma resposta rápida ainda. Crie uma para reutilizar em conversas.',
    editTitle: 'Editar resposta rápida',
    createTitle: 'Nova resposta rápida',
    nameLabel: 'Nome',
    namePlaceholder: 'ex.: Horário comercial',
    kindText: 'Texto',
    kindInteractive: 'Interativa',
    contentPlaceholder: 'Texto da mensagem a inserir',
    toast: {
      nameRequired: 'Informe um nome para a resposta rápida.',
      saveFailed: 'Não foi possível salvar a resposta rápida.',
      updated: 'Resposta rápida atualizada.',
      created: 'Resposta rápida criada.',
      deleteFailed: 'Não foi possível excluir a resposta rápida.',
      deleteConfirm: 'Excluir esta resposta rápida?',
    },
  },
  whatsapp: {
    title: 'Conexão WhatsApp',
    description:
      'Conecte sua API WhatsApp Business da Meta. Credenciais, webhook e passos de configuração ficam aqui.',
    connection: {
      valid: 'Credenciais válidas',
      notConnected: 'Não conectado',
      validHint:
        'Seu token de acesso autentica com a Meta. Veja o status de registro abaixo para saber se os webhooks estão configurados.',
      notConnectedHint:
        'Configure suas credenciais da API Meta abaixo para conectar sua conta WhatsApp Business.',
      tokenExpired:
        'O token de acesso da Meta expirou — gere um novo token permanente no Meta Business Suite e salve aqui.',
      tokenCorrupted:
        'O token armazenado não pôde ser descriptografado — redefina a configuração e informe as credenciais novamente.',
      credentialsRejected: 'A Meta rejeitou as credenciais: {detail}',
      objectNotFound:
        'Não foi possível acessar este número na Meta. As credenciais podem ter expirado ou o número foi desconectado — clique em Conectar WhatsApp para reconectar.',
    },
    metaErrorStep: 'Etapa',
    metaErrorCode: 'Código de erro da Meta',
    metaErrorTrace: 'ID de rastreamento',
    metaErrorMessage: 'A Meta disse',
    metaErrorDetailsHint: 'Cite estes detalhes ao contatar o suporte da Meta.',
    phoneNumberIdNotNumeric:
      'O ID do número de telefone deve conter só dígitos. Copie o ID numérico em Meta → WhatsApp → Configuração da API — não o número em si.',
    wabaIdNotNumeric:
      'O ID da conta WhatsApp Business deve conter só dígitos. Copie em Meta → WhatsApp → Configuração da API.',
    wabaSubscribed:
      'A conta WhatsApp Business está inscrita neste app — os webhooks de entrada podem ser entregues.',
    wabaNotSubscribed:
      'A conta WhatsApp Business não está inscrita neste app, então a Meta não entregará webhooks de entrada. Informe o token de acesso de novo e salve para inscrevê-la.',
    registration: {
      registered: 'Registrado — a Meta entregará eventos ao wacrm',
      notRegistered: 'Não registrado — a Meta não entregará eventos',
      verify: 'Verificar com a Meta',
      subscribedSince: 'Inscrito desde {date}.',
      subscribedUnknown: 'desconhecido',
      verifyHint: 'Clique em Verificar com a Meta se os eventos pararem de chegar.',
      lastFailed: 'Última tentativa falhou com: "{error}".',
      retryHint:
        'Informe (ou corrija) o PIN de 2 etapas abaixo e clique em Salvar configuração para tentar novamente.',
      legacyHint:
        'Este número foi salvo antes do rastreamento de registro existir, ou o registro foi ignorado. Informe o PIN de 2 etapas abaixo e clique em Salvar configuração para inscrevê-lo.',
      diagnostic: 'Diagnóstico — última execução:',
      live: 'ativo',
      notLive: 'inativo',
    },
    resetBanner: {
      title: 'O token armazenado não pode ser descriptografado',
      reset: 'Redefinir configuração',
      resetting: 'Redefinindo...',
    },
    advanced: {
      show: 'Configuração avançada (manual)',
      hide: 'Ocultar configuração avançada',
    },
    credentials: {
      lastSaveFailed: 'Falha ao salvar',
      title: 'Credenciais da API',
      description: 'Informe suas credenciais da API WhatsApp Business da Meta.',
      phoneNumberId: 'ID do número de telefone',
      phoneNumberIdPlaceholder: 'ex.: 100234567890123',
      wabaId: 'ID da conta WhatsApp Business',
      wabaIdPlaceholder: 'ex.: 100234567890456',
      accessToken: 'Token de acesso permanente',
      accessTokenPlaceholder: 'Informe seu token de acesso',
      tokenHidden:
        'O token está oculto por segurança. Informe-o novamente para atualizar a configuração.',
      verifyToken: 'Token de verificação do webhook',
      verifyTokenPlaceholder: 'Crie um token de verificação personalizado',
      verifyTokenHint:
        'Uma string personalizada que você cria. Deve coincidir com o token definido nas configurações de webhook da Meta.',
      verifyTokenSaved:
        'Já existe um token de verificação salvo. Deixe como está para mantê-lo ou digite um novo para substituir.',
      pin: 'PIN de verificação em duas etapas',
      pinOptional: '(opcional)',
      pinPlaceholder: 'PIN de 6 dígitos do Gerenciador WhatsApp da Meta',
    },
    embeddedSignup: {
      title: 'Conectar com a Meta',
      description:
        'Abre o Cadastro incorporado da Meta. Ao concluir, o número e o token são salvos automaticamente — sem colar credenciais na mão.',
      cta: 'Conectar WhatsApp',
      connecting: 'Conectando…',
      success: 'WhatsApp conectado com sucesso.',
      failed: 'Não foi possível concluir a conexão.',
      cancelled: 'Conexão cancelada.',
      noCode: 'A Meta não devolveu o código de autorização.',
      missingAssets: 'Faltou o ID do número ou da WABA. Conclua o fluxo até o fim.',
      sdkNotReady: 'SDK da Meta ainda não carregou. Tente de novo em instantes.',
      savedWithRegisterError:
        'Credenciais salvas, mas o registro do número falhou — confira o PIN e use Verificar com a Meta.',
      savedNeedsPin:
        'Número conectado, mas ainda não registrado. Informe o PIN de verificação em duas etapas e conecte de novo para poder enviar e receber mensagens.',
      verifyTokenHint:
        'Guarde este verify token do webhook (ou use o já configurado no app Meta):',
      appSyncStarted: 'Importando conversas e contatos do WhatsApp Business',
      appSyncStartedDesc:
        'Deixe o app aberto no celular. Pode levar alguns minutos; as conversas aparecem na caixa de entrada conforme chegam.',
      appSyncFailed:
        'Número conectado, mas a importação do histórico do app falhou. As mensagens novas continuam sincronizando; para importar o histórico, desconecte no WhatsApp Business e conecte de novo.',
      timeout:
        'A conexão demorou demais. Feche o popup da Meta, se estiver aberto, e tente de novo.',
      cancel: 'Cancelar',
      metaError: 'A Meta interrompeu o cadastro: {message}',
      popupBlockedTitle: 'O navegador bloqueou a janela da Meta',
      popupBlockedHelp:
        'O cadastro acontece numa janela pop-up. Clique no ícone de bloqueio na barra de endereço e escolha “Sempre permitir pop-ups deste site”, ou desative extensões de bloqueio de anúncios nesta aba.',
      popupBlockedEdge:
        'No Edge: Configurações → Cookies e permissões do site → Pop-ups e redirecionamentos → Permitir. No Chrome: Configurações → Privacidade e segurança → Configurações do site → Pop-ups e redirecionamentos.',
      popupBlockedOpenTab: 'Abrir o cadastro em uma nova aba',
      diagnostics: 'Diagnóstico da conexão',
      copyDiagnostics: 'Copiar diagnóstico',
      diagnosticsCopied: 'Diagnóstico copiado.',
    },
    webhook: {
      title: 'Configuração do webhook',
      description: 'Use esta URL como callback do webhook no painel do app Meta.',
      callbackUrl: 'URL de callback do webhook',
    },
    media: {
      title: 'Armazenamento de anexos',
      description:
        'A Meta exclui mídias recebidas cerca de 30 dias depois. Os anexos podem ser copiados para o seu próprio storage para continuarem visíveis.',
      mirrorInbound: 'Manter anexos recebidos',
      mirrorInboundDesc:
        'Salva uma cópia de cada foto, vídeo, áudio e documento enviado pelos clientes. Usa o storage do Supabase; arquivos acima de 16 MB são ignorados.',
      mirrorInboundOffWarning:
        'Novos anexos deixarão de ser copiados e ficarão indisponíveis cerca de 30 dias após o recebimento.',
      mirrorInboundSaveFailed: 'Não foi possível atualizar a configuração de anexos.',
    },
    actions: {
      save: 'Salvar configuração',
      saving: 'Salvando...',
      test: 'Testar conexão da API',
      testing: 'Testando...',
      reset: 'Redefinir configuração',
    },
    setup: {
      title: 'Instruções de configuração',
      description: 'Siga estes passos para conectar sua API WhatsApp Business.',
      docsLink: 'Documentação da API WhatsApp da Meta',
      step1Title: 'Criar um app Meta',
      step1_1: 'Acesse developers.facebook.com',
      step1_2: 'Clique em "Meus apps" e depois em "Criar app"',
      step1_3: 'Selecione "Empresa" como tipo de app',
      step1_4: 'Preencha os dados e crie o app',
      step2Title: 'Adicionar produto WhatsApp',
      step2_1: 'No painel do app, clique em "Adicionar produto"',
      step2_2: 'Encontre "WhatsApp" e clique em "Configurar"',
      step2_3: 'Siga o assistente para vincular sua empresa',
      step3Title: 'Obter credenciais da API',
      step3_1: 'Vá em WhatsApp > Configuração da API',
      step3_2: 'Copie o <strong class="text-foreground">ID do número de telefone</strong>',
      step3_3: 'Copie o <strong class="text-foreground">ID da conta WhatsApp Business</strong>',
      step3_4: 'Gere um <strong class="text-foreground">Token de acesso permanente</strong> em Configurações comerciais > Usuários do sistema',
      step4Title: 'Configurar webhooks',
      step4_1: 'Vá em WhatsApp > Configuração',
      step4_2: 'Clique em "Editar" na seção Webhook',
      step4_3: 'Cole a <strong class="text-foreground">URL de callback do webhook</strong> acima',
      step4_4: 'Informe o mesmo <strong class="text-foreground">Token de verificação</strong> definido aqui',
      step4_5: 'Inscreva-se no campo de webhook "messages"',
    },
    toast: {
      loadFailed: 'Falha ao carregar configuração do WhatsApp',
      phoneRequired: 'ID do número de telefone é obrigatório',
      tokenRequired: 'Token de acesso é obrigatório na configuração inicial',
      reenterToken: 'Informe novamente o token de acesso para salvar alterações',
      saveFailed: 'Falha ao salvar configuração',
      registeredFailed: 'Salvo, mas a Meta não registrou o número: {error}',
      registeredSkipped:
        'Credenciais salvas e verificadas. O registro de entrada foi ignorado (sem PIN) — veja o status de registro abaixo.',
      connectedNamed: 'Ativo — {name} já pode receber eventos.',
      connected: 'WhatsApp conectado. Os eventos começarão em até um minuto.',
      testSuccessNamed: 'Conectado a {name}',
      testSuccess: 'Conexão com a API bem-sucedida',
      testFailed: 'Falha na conexão com a API',
      testNetworkFailed: 'Teste de conexão falhou. Verifique a rede e tente novamente.',
      verifySuccess: 'Número totalmente configurado — a Meta está entregando eventos.',
      verifyFailed:
        'Número não totalmente registrado. Veja as verificações abaixo para saber qual etapa falhou.',
      verifyEndpointFailed: 'Não foi possível acessar o endpoint de verificação.',
      resetConfirm:
        'Isso excluirá a configuração atual do WhatsApp para você informá-la novamente. Continuar?',
      resetFailed: 'Falha ao redefinir configuração',
      resetSuccess: 'Configuração limpa. Agora você pode informar suas credenciais novamente.',
      webhookCopied: 'URL do webhook copiada',
    },
  },
  templates: {
    title: 'Modelos de mensagem',
    description:
      'Crie modelos e envie para aprovação da Meta. Use "Sincronizar da Meta" para importar modelos aprovados em outro lugar.',
    sync: 'Sincronizar da Meta',
    syncing: 'Sincronizando…',
    syncTitle: 'Importar modelos aprovados da sua conta WhatsApp Business da Meta',
    new: 'Novo modelo',
    empty: 'Nenhum modelo ainda.',
    emptyHint: 'Crie seu primeiro modelo de mensagem para começar.',
    qualityScore: 'Pontuação de qualidade da Meta',
    edit: 'Editar',
    delete: 'Excluir',
    submit: 'Enviar para aprovação',
    submitting: 'Enviando…',
    deleteDialog: {
      title: 'Excluir modelo?',
      meta:
        '"{name}" será excluído da Meta e do wacrm. Disparos ativos que usam este modelo começarão a falhar no próximo envio. Isso não pode ser desfeito.',
      local:
        '"{name}" será excluído do wacrm. Nunca foi enviado à Meta, então não há limpeza remota.',
    },
    toast: {
      loadFailed: 'Falha ao carregar modelos',
      submitFailed: 'Falha ao enviar',
      syncFailed: 'Falha ao sincronizar modelos',
      syncPartial: 'Falha ao sincronizar: {names}{suffix}',
      deleted: 'Modelo excluído',
      deleteFailed: 'Falha ao excluir modelo',
      headerImageType: 'A imagem do cabeçalho deve ser JPEG ou PNG.',
      headerImageSize: 'A imagem do cabeçalho deve ter menos de {maxMb} MB.',
      headerVideoType: 'O vídeo do cabeçalho deve ser MP4 ou 3GPP.',
      headerDocumentType: 'O documento do cabeçalho deve ser PDF, Word, PowerPoint, Excel ou texto.',
      mediaTooLarge: 'O arquivo tem {size} MB — o limite de upload é {max} MB.',
      imageUploaded: 'Arquivo enviado.',
      uploadFailed: 'Falha no upload.',
    },
    form: {
      uploadImage: 'Enviar imagem',
      uploadVideo: 'Enviar vídeo',
      uploadDocument: 'Enviar documento',
      uploadHintImage: 'JPEG ou PNG, ≤5 MB',
      uploadHintVideo: 'MP4 ou 3GPP, ≤16 MB',
      uploadHintDocument: 'PDF, Word, PowerPoint, Excel ou texto, ≤16 MB',
      mediaHint: 'Envie um arquivo ou cole um link HTTPS público — nós enviamos para a Meta revisar automaticamente.',
      imageHint: ' Recomendado ≥800×418 px.',
      videoHint: ' Recomendado MP4 ou 3GPP, ≤16 MB, ≤60 segundos.',
      documentHint: ' PDF, Word, PowerPoint, Excel ou texto, ≤100 MB por link (≤16 MB enviando aqui).',
      headerTextPlaceholder: 'Texto do cabeçalho (máx. 60 caracteres, {{1}} opcional)',
      headerSampleAria: 'Valor de exemplo para variável do cabeçalho',
      headerSamplePlaceholder: 'Valor de exemplo para {{1}} (obrigatório para revisão da Meta)',
      bodyPlaceholder: 'Olá {{1}}, seu pedido {{2}} foi confirmado.',
      bodyHint: 'Use {{1}}, {{2}} para variáveis (devem ser contíguas começando em {{1}}).',
      urlPlaceholder: 'https://exemplo.com/caminho ou com sufixo {{1}}',
      urlSamplePlaceholder: 'Valor de exemplo para {{1}} (obrigatório quando a URL tem variável)',
    },
  },
  fields: {
    title: 'Campos e tags',
    description:
      'Duas formas de organizar contatos: tags coloridas para agrupamento rápido e campos personalizados para dados estruturados.',
    tags: {
      title: 'Tags',
      description: 'Rótulos coloridos para agrupar e filtrar contatos.',
      empty: 'Nenhuma tag ainda — crie a primeira abaixo.',
      placeholder: 'ex.: Newsletter',
      add: 'Adicionar tag',
      deleteTitle: 'Excluir tag',
      deleteDescription:
        'Excluir a tag "{name}"? Isso a remove de todos os contatos e não pode ser desfeito.',
      deleteConfirm: 'Excluir tag',
      useColor: 'Usar {name}',
      deleteAria: 'Excluir {name}',
      toast: {
        loadFailed: 'Falha ao carregar tags',
        nameRequired: 'Nome da tag é obrigatório',
        notAuthenticated: 'Não autenticado',
        created: 'Tag criada',
        createFailed: 'Falha ao criar tag',
        deleted: 'Tag excluída',
        deleteFailed: 'Falha ao excluir tag',
      },
    },
    customFields: {
      title: 'Campos personalizados',
      description:
        'Campos extras de contato (ex.: CEP, origem do lead). Aparecem em todos os contatos e na ação de automação “Atualizar campo do contato”.',
    },
  },
  deals: {
    title: 'Negócios e moeda',
    description:
      'A moeda usada para novos negócios e totais do funil e do painel.',
    defaultCurrency: 'Moeda padrão',
    cardDescription:
      'Novos negócios usam esta moeda, e totais do funil e painel são exibidos nela. Negócios existentes mantêm a moeda salva.',
    currency: 'Moeda',
    adminOnly: 'Somente administradores da conta podem alterar a moeda padrão.',
    toast: {
      saveFailed: 'Falha ao salvar moeda padrão',
      saved: 'Moeda padrão atualizada',
    },
  },
  api: {
    title: 'Chaves de API',
    description: 'Crie e gerencie chaves de API para integrações.',
    descriptionRich:
      'As chaves autenticam a API REST pública ({path}) para você criar suas próprias automações. Envie como {authHeader}.',
    new: 'Nova chave de API',
    empty: 'Nenhuma chave de API ainda.',
    emptyAdmin: 'Clique em Nova chave de API para criar uma.',
    emptyViewer: 'Peça a um administrador para criar uma.',
    revoked: 'Revogada',
    expired: 'Expirada',
    noScopes: 'Sem escopos',
    created: 'Criada em {date}',
    lastUsed: 'último uso em {date}',
    neverUsed: 'nunca usada',
    expires: 'expira em {date}',
    revoke: 'Revogar',
    revokedToast: 'Revogada "{name}"',
    create: {
      title: 'Nova chave de API',
      description:
        'Nomeie conforme a integração que a usará e conceda apenas os escopos necessários.',
      revealTitle: 'Copie sua chave de API',
      revealDescription:
        'Esta é a única vez que a chave completa é exibida. Guarde em local seguro — se perder, revogue e crie uma nova.',
      keyLabel: 'Chave de API',
      name: 'Nome',
      namePlaceholder: 'ex.: Automação Zapier',
      scopes: 'Escopos',
      noScopesHint:
        'Uma chave sem escopos ainda pode chamar GET /api/v1/me para verificar se funciona.',
      create: 'Criar chave',
      done: 'Concluído',
      errors: {
        nameRequired: 'Dê um nome à chave',
        createFailed: 'Falha ao criar chave',
        loadFailed: 'Falha ao carregar chaves de API',
        revokeFailed: 'Falha ao revogar chave',
        copyManual: 'Falha ao copiar — selecione e copie manualmente',
      },
      success: {
        copied: 'Chave de API copiada',
      },
    },
  },
  ai: {
    title: 'Configuração do agente',
    description: 'Configure o agente de IA que responde na sua inbox.',
    adminOnly: 'Somente admins e proprietários podem alterar a configuração de IA.',
    loading: 'Carregando…',
    provider: {
      modelRecommended: 'Recomendado',
      modelCustom: 'Personalizado',
      modelHint: 'Escolha um modelo da lista ou digite qualquer ID de modelo que seu provedor aceite.',
      title: 'Provedor e chave',
      description:
        'Sua chave é criptografada em repouso (AES-256-GCM) e não é exibida novamente após salvar.',
      providerLabel: 'Provedor',
      modelLabel: 'Modelo',
      apiKeyLabel: 'Chave de API',
      testKey: 'Testar chave',
      embeddingsKeyLabel: 'Chave de embeddings',
      embeddingsKeyOptional: '(opcional — habilita busca semântica na base de conhecimento)',
      embeddingsPlaceholder: 'sk-... (OpenAI)',
      embeddingsHint:
        'Chave OpenAI usada apenas para embedar sua base de conhecimento (text-embedding-3-small){sameKey}. Deixe em branco para usar busca por palavras-chave. Limpe para desativar a busca semântica.',
      embeddingsSameKey: ' — pode ser a mesma chave acima',
      providers: {
        openai: 'OpenAI',
        anthropic: 'Anthropic (Claude)',
        openai_compatible: 'API compatível com OpenAI (OpenRouter, Groq, Ollama…)',
      },
      modelFreeTextHint:
        'Digite o ID exato do modelo que o seu provedor espera (ex.: llama-3.3-70b-versatile no Groq).',
      baseUrl: 'URL base',
      baseUrlHint:
        'URL base da API compatível com OpenAI, por exemplo https://api.groq.com/openai/v1. O caminho /chat/completions é adicionado automaticamente, a menos que você já o inclua.',
    },
    behaviour: {
      examplesLabel: 'Exemplos de conversa',
      examplesPlaceholder: 'Cliente: Vocês abrem sábado?\nAtendente: Sim, das 8h ao meio-dia. Quer que eu marque um horário?',
      examplesHint: 'Cole algumas conversas reais para a IA copiar seu tom e suas respostas.',
      previewTitle: 'Prévia',
      previewEmpty: 'Adicione exemplos para ver como eles vão guiar as respostas.',
      title: 'Comportamento',
      description:
        'Conte ao assistente sobre seu negócio — produtos, tom de voz, o que pode ou não prometer. Esse contexto alimenta rascunhos e respostas automáticas.',
      promptLabel: 'Contexto do negócio e instruções',
      promptPlaceholder:
        'Ex.: Somos a Acme, loja de equipamentos para café. Seja cordial e objetivo. Nunca informe preços ou prazos — encaminhe para um humano nesses casos.',
      enableTitle: 'Ativar assistente de IA',
      enableDescription:
        'Interruptor principal. Ativa o botão “Rascunhar com IA” na inbox.',
      autoReplyTitle: 'Resposta automática a mensagens recebidas',
      autoReplyDescription:
        'O bot responde novas mensagens automaticamente (somente quando nenhum fluxo trata delas e nenhum agente está atribuído). Encaminha para um humano quando não consegue ajudar.',
      maxRepliesLabel: 'Máx. de respostas automáticas por conversa',
      maxRepliesDescription:
        'Após esse número de respostas do bot em uma conversa, a IA para e passa o atendimento dessa conversa para um humano (agente configurado em “Encaminhar para”, ou fila compartilhada).',
      handoffTo: 'Encaminhar para',
      handoffToDesc:
        'Quando o bot não puder ajudar ou atingir o limite de respostas, atribui a conversa a este membro (ou deixa na fila compartilhada).',
      handoffQueue: 'Fila compartilhada (sem atribuição)',
    },
    knowledge: {
      title: 'Base de conhecimento',
      description: 'Documentos que o agente pode consultar ao responder clientes.',
      semanticOn: ' Busca semântica ativa (chave de embeddings configurada).',
      semanticOff:
        ' Usando busca por palavras-chave — adicione uma chave de embeddings acima para busca semântica.',
      empty: 'Nenhum documento ainda.',
      edit: 'Editar',
      delete: 'Excluir',
      titleLabel: 'Título',
      titlePlaceholder: 'Ex.: Política de trocas e reembolsos',
      contentLabel: 'Conteúdo',
      contentPlaceholder:
        'Cole a resposta da FAQ, texto da política ou detalhes do produto…',
      cancel: 'Cancelar',
      saveDocument: 'Salvar documento',
      addDocument: 'Adicionar documento',
      reindex: 'Reindexar',
      reindexTitle:
        'Re-embedar todos os documentos (ex.: após adicionar chave de embeddings)',
    },
    actions: {
      remove: 'Remover',
      save: 'Salvar',
    },
    toast: {
      loadFailed: 'Falha ao carregar configuração de IA',
      loadKnowledgeFailed: 'Falha ao carregar base de conhecimento',
      testSuccess: 'Chave válida — o provedor respondeu.',
      testFailed: 'O provedor rejeitou a solicitação.',
      testUnreachable: 'Não foi possível contatar o provedor.',
      modelRequired: 'Informe o nome do modelo.',
      baseUrlRequired: 'Informe a URL base da API compatível com OpenAI.',
      keyRequired: 'Informe sua chave de API.',
      saveSuccess: 'Assistente de IA salvo.',
      saveFailed: 'Falha ao salvar.',
      removeSuccess: 'Configuração de IA removida.',
      removeFailed: 'Falha ao remover.',
      openDocFailed: 'Falha ao abrir documento',
      titleContentRequired: 'Título e conteúdo são obrigatórios.',
      docAdded: 'Documento adicionado.',
      docUpdated: 'Documento atualizado.',
      docRemoved: 'Documento removido.',
      reindexed: '{count} documento(s) reindexado(s).',
      reindexWithFailures:
        '{reindexed} de {total} documento(s) reindexado(s). {failedCount} falharam: {titles}. Use Reindexar para tentar de novo.',
      reindexKeywordOnly:
        '{count} documento(s) reindexado(s), mas {keywordOnlyCount} só aparecem em busca por palavra-chave (a indexação semântica falhou). Use Reindexar para tentar de novo.',
      reindexFailed: 'Falha ao reindexar.',
    },
  },
} as const;
