import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { InitiateAuthCommand, NotAuthorizedException, UserNotConfirmedException, UserNotFoundException } from '@aws-sdk/client-cognito-identity-provider';

import { response } from "../utils/response";
import { bodyParser } from '../utils/bodyParser';
import { cognitoClient } from '../libs/cognitoClient';
import { getErrorMessage } from '../utils/getErrorMessage';

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const { email, password } = bodyParser(event.body);

    const command = new InitiateAuthCommand({
      ClientId: process.env.COGNITO_CLIENT_ID,
      AuthFlow: 'USER_PASSWORD_AUTH',
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      }
    });

    const { AuthenticationResult } = await cognitoClient.send(command);

    if (!AuthenticationResult) {
      return response(401, { error: 'Invalid credentiais.' });
    }

    return response(200, {
      accessToken: AuthenticationResult.AccessToken,
      refreshToken: AuthenticationResult.RefreshToken,
    })
  } catch (error) {
    if (error instanceof UserNotFoundException) {
      return response(401, { error: 'Invalid credentiais.' });
    }

    if (error instanceof NotAuthorizedException) {
      return response(401, { error: 'Invalid credentiais.' });
    }

    if (error instanceof UserNotConfirmedException) {
      return response(401, { error: 'You need to confirm your account before signin.' });
    }

    const defaultError = getErrorMessage(error);
    return response(defaultError.statusCode, { error: defaultError.error });
  }
}
