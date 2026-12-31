/**
 * Returns the JWT signing secret, enforcing explicit configuration in production.
 */
export const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('JWT_SECRET environment variable must be set in production');
    }
    return 'your_jwt_secret_key_here_spendwise';
  }
  return secret;
};
