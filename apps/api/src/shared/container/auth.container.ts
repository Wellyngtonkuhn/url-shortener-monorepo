import { env } from "../config/env"
import { GoogleOAuthProvider } from "../infrastructure/auth/providers/google-oauth.provider"

export const googleProvider = new GoogleOAuthProvider({
  clientId: env.GOOGLE_CLIENT_ID,
  redirectUri: env.GOOGLE_REDIRECT_URI,
  authorizationEndpoint: env.AUTHORIZATION_END_POINT
})
