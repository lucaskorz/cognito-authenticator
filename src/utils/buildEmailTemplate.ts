export function buildEmailTemplate(params: {
  title: string;
  message: string;
  code?: string;
}) {
  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${params.title}</title>
      </head>

      <body
        style="
          margin: 0;
          padding: 0;
          background-color: #f4f7fb;
          font-family: Arial, Helvetica, sans-serif;
        "
      >
        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="padding: 40px 16px"
        >
          <tr>
            <td align="center">
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  max-width: 600px;
                  background-color: #ffffff;
                  border-radius: 12px;
                  padding: 40px 32px;
                "
              >
                <tr>
                  <td>
                    <h1
                      style="
                        margin: 0 0 24px;
                        font-size: 28px;
                        color: #111827;
                      "
                    >
                      ${params.title}
                    </h1>

                    <p
                      style="
                        margin: 0 0 24px;
                        font-size: 16px;
                        line-height: 26px;
                        color: #374151;
                      "
                    >
                      ${params.message}
                    </p>

                    ${params.code
      ? `
                          <div
                            style="
                              background-color: #f3f4f6;
                              border-radius: 10px;
                              padding: 20px;
                              text-align: center;
                              margin-bottom: 24px;
                            "
                          >
                            <span
                              style="
                                font-size: 32px;
                                font-weight: bold;
                                letter-spacing: 8px;
                                color: #111827;
                              "
                            >
                              ${params.code}
                            </span>
                          </div>
                        `
      : ''
    }

                    <p
                      style="
                        margin: 0;
                        font-size: 14px;
                        line-height: 22px;
                        color: #6b7280;
                      "
                    >
                      Caso você não tenha solicitado esta ação, ignore este e-mail.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}