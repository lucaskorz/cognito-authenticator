import { CustomMessageTriggerEvent } from 'aws-lambda';

import { buildEmailTemplate } from '../utils/buildEmailTemplate';

export async function handler(event: CustomMessageTriggerEvent) {
  const userName =
    event.request?.userAttributes?.given_name ??
    event.request?.userAttributes?.name ??
    'Usuário';

  const code = event.request?.codeParameter;

  switch (event.triggerSource) {
    case 'CustomMessage_SignUp': {
      event.response.emailSubject = `Bem-vindo(a), ${userName}`;

      event.response.emailMessage = buildEmailTemplate({
        title: `Bem-vindo(a), ${userName}`,
        message:
          'Obrigado por criar sua conta. Utilize o código abaixo para confirmar seu cadastro.',
        code,
      });

      break;
    }

    case 'CustomMessage_ForgotPassword': {
      event.response.emailSubject = 'Recuperação de senha';

      event.response.emailMessage = buildEmailTemplate({
        title: 'Recuperação de senha',
        message:
          'Recebemos uma solicitação para redefinir sua senha. Utilize o código abaixo para continuar.',
        code,
      });

      break;
    }

    case 'CustomMessage_AdminCreateUser': {
      event.response.emailSubject = 'Sua conta foi criada';

      event.response.emailMessage = buildEmailTemplate({
        title: `Olá, ${userName}`,
        message:
          'Sua conta foi criada por um administrador. Utilize o código abaixo para acessar sua conta e definir uma nova senha.',
        code,
      });

      break;
    }

    case 'CustomMessage_Authentication': {
      event.response.emailSubject = 'Código de autenticação';

      event.response.emailMessage = buildEmailTemplate({
        title: 'Código de autenticação',
        message:
          'Utilize o código abaixo para concluir sua autenticação.',
        code,
      });

      break;
    }

    case 'CustomMessage_ResendCode': {
      event.response.emailSubject = 'Reenvio de código';

      event.response.emailMessage = buildEmailTemplate({
        title: 'Reenvio de código',
        message:
          'Conforme solicitado, estamos reenviando seu código de verificação.',
        code,
      });

      break;
    }

    case 'CustomMessage_UpdateUserAttribute': {
      event.response.emailSubject = 'Atualização de atributo';

      event.response.emailMessage = buildEmailTemplate({
        title: 'Confirmação de atualização',
        message:
          'Utilize o código abaixo para confirmar a atualização das informações da sua conta.',
        code,
      });

      break;
    }

    case 'CustomMessage_VerifyUserAttribute': {
      event.response.emailSubject = 'Verificação de atributo';

      event.response.emailMessage = buildEmailTemplate({
        title: 'Verificação de conta',
        message:
          'Utilize o código abaixo para verificar as informações da sua conta.',
        code,
      });

      break;
    }
  }

  return event;
}