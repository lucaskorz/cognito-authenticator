import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { InitiateAuthCommand } from '@aws-sdk/client-cognito-identity-provider';

import { response } from "../utils/response";
import { bodyParser } from '../utils/bodyParser';
import { cognitoClient } from '../libs/cognitoClient';
import { getErrorMessage } from '../utils/getErrorMessage';

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const { refreshToken } = bodyParser(event.body);

    const command = new InitiateAuthCommand({
      ClientId: process.env.COGNITO_CLIENT_ID,
      AuthFlow: 'REFRESH_TOKEN_AUTH',
      AuthParameters: {
        REFRESH_TOKEN: refreshToken
      }
    });

    const { AuthenticationResult } = await cognitoClient.send(command);

    if (!AuthenticationResult) {
      return response(401, { error: 'Invalid credentiais.' });
    }

    return response(200, { accessToken: AuthenticationResult.AccessToken });
  } catch (error) {
    const defaultError = getErrorMessage(error);
    return response(defaultError.statusCode, { error: defaultError.error });
  }
}
