import { normalizeTopError } from './agent';

describe('agent normalizeTopError (Articles.top)', () => {
  it('TC-12: network error (no response) rejects with response.body.errors', () => {
    const networkError = new Error('Request has been terminated');
    return normalizeTopError(networkError).then(
      () => { throw new Error('should not resolve'); },
      err => {
        expect(err.response).toBeDefined();
        expect(err.response.body).toBeDefined();
        expect(err.response.body.errors).toEqual({ network: ['unavailable'] });
      }
    );
  });

  it('TC-12: undefined error also rejects with response.body.errors', () => {
    return normalizeTopError(undefined).then(
      () => { throw new Error('should not resolve'); },
      err => {
        expect(err.response.body.errors).toEqual({ network: ['unavailable'] });
      }
    );
  });

  it('TC-12: HTTP 500 error keeps original response.body and still rejects', () => {
    const body = { errors: { message: ['Internal Server Error'] } };
    const httpError = { status: 500, response: { status: 500, body } };
    return normalizeTopError(httpError).then(
      () => { throw new Error('should not resolve'); },
      err => {
        expect(err).toBe(httpError);
        expect(err.response.body).toBe(body);
      }
    );
  });
});
