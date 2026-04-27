import { api } from '@/config';
import { UseCasesAliases, UseCasesConfig } from '@/src/api';
import { rest } from 'msw';

export const handlers = [
  // POST_AUTH_EMAIL_OTP - Request email OTP
  rest.post(`${api.url}${UseCasesConfig[UseCasesAliases.POST_AUTH_EMAIL_OTP].endpoint}`, async (req, res, ctx) => {
    const body = await req.json();
    console.log('POST_AUTH_EMAIL_OTP - Email:', body.email);

    return res(
      ctx.status(200),
      ctx.json({
        message: 'OTP sent to email successfully',
        success: true
      })
    );
  }),

  // POST_AUTH_EMAIL_OTP_CODE - Verify email OTP code
  rest.post(`${api.url}${UseCasesConfig[UseCasesAliases.POST_AUTH_EMAIL_OTP_CODE].endpoint}`, async (req, res, ctx) => {
    const body = await req.json();
    console.log('POST_AUTH_EMAIL_OTP_CODE - Email:', body.email, 'Code:', body.code);

    // Mock validation: accept code "123456"
    if (body.code === '123456') {
      return res(
        ctx.status(200),
        ctx.json({
          accessToken: 'mock-access-token-' + Date.now(),
          accessTokenExpirationDate: Date.now() + 3600000, // 1 hour
          refreshToken: 'mock-refresh-token-' + Date.now(),
        })
      );
    }

    return res(
      ctx.status(401),
      ctx.json({
        message: 'Invalid OTP code',
        error: 'INVALID_OTP'
      })
    );
  }),

  // POST_AUTH_SMS_OTP - Request SMS OTP
  rest.post(`${api.url}${UseCasesConfig[UseCasesAliases.POST_AUTH_SMS_OTP].endpoint}`, async (req, res, ctx) => {
    const body = await req.json();
    console.log('POST_AUTH_SMS_OTP - Phone:', body.phoneNumber);

    return res(
      ctx.status(200),
      ctx.json({
        message: 'OTP sent via SMS successfully',
        success: true
      })
    );
  }),

  // POST_AUTH_SMS_OTP_CODE - Verify SMS OTP code
  rest.post(`${api.url}${UseCasesConfig[UseCasesAliases.POST_AUTH_SMS_OTP_CODE].endpoint}`, async (req, res, ctx) => {
    const body = await req.json();
    console.log('POST_AUTH_SMS_OTP_CODE - Phone:', body.phoneNumber, 'Code:', body.code);

    // Mock validation: accept code "123456"
    if (body.code === '123456') {
      return res(
        ctx.status(200),
        ctx.json({
          accessToken: 'mock-access-token-' + Date.now(),
          accessTokenExpirationDate: Date.now() + 3600000, // 1 hour
          refreshToken: 'mock-refresh-token-' + Date.now(),
        })
      );
    }

    return res(
      ctx.status(401),
      ctx.json({
        message: 'Invalid OTP code',
        error: 'INVALID_OTP'
      })
    );
  }),
];

