/** Route-interception helpers for API mocking in tests. */

const {
  makeAuthTokenResponse,
  makeGameInitResponse,
  makeSpinResponse,
  makeRouletteInitResponse,
  makeRouletteSpinResponse,
  makeAmericanRouletteInitResponse,
  makeAmericanRouletteSpinResponse,
  makeHistoryResponse,
  makeRoundDetailResponse,
} = require('./mock-data');

// ── Auth ───────────────────────────────────────────────────────────────

/** Mock /auth/refresh to return a valid token (makes protected routes accessible). */
async function mockAuth(context) {
  await context.route('**/api/v1/auth/refresh', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeAuthTokenResponse()),
    }),
  );
}

/** Mock /auth/refresh to return 401 (simulates unauthenticated state). */
async function mockAuthFailure(context) {
  await context.route('**/api/v1/auth/refresh', (route) =>
    route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'unauthorized' }),
    }),
  );
}

/** Mock /auth/login to succeed. */
async function mockLogin(context) {
  await context.route('**/api/v1/auth/login', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeAuthTokenResponse()),
    }),
  );
}

// ── Game ───────────────────────────────────────────────────────────────

/** Mock /game/init to return a valid session. */
async function mockGameInit(context, overrides) {
  await context.route('**/api/v1/game/init', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeGameInitResponse(overrides)),
    }),
  );
}

/** Mock /spin to return a winning spin result. Auto-increments spin_id. */
async function mockSpin(context, overrides) {
  let count = 0;
  await context.route('**/api/v1/spin', (route) => {
    count++;
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ...makeSpinResponse(overrides),
        spin_id: `spin_e2e_${count}`,
      }),
    });
  });
}

/** Stub image generation endpoint (not needed for tests). */
async function mockImages(context) {
  await context.route('**/api/v1/images/generate', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: '{"error":"unavailable"}',
    }),
  );
}

/** Mock /auth/register to succeed. */
async function mockRegister(context) {
  await context.route('**/api/v1/auth/register', (route) =>
    route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify(makeAuthTokenResponse()),
    }),
  );
}

/** Mock /auth/login to return 401. */
async function mockLoginError(context, message = 'Invalid credentials') {
  await context.route('**/api/v1/auth/login', (route) =>
    route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({ error: message }),
    }),
  );
}

/** Mock /auth/logout to succeed. */
async function mockLogout(context) {
  await context.route('**/api/v1/auth/logout', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{}',
    }),
  );
}

// ── Error mocks ───────────────────────────────────────────────────────

/** Mock /spin to return a server error. */
async function mockSpinError(context, status = 500, message = 'Internal server error') {
  await context.route('**/api/v1/spin', (route) =>
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify({ error: message }),
    }),
  );
}

/** Mock /game/init to return an error. */
async function mockGameInitError(context, status = 500, message = 'Game initialization failed') {
  await context.route('**/api/v1/game/init', (route) =>
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify({ error: message }),
    }),
  );
}

// ── Roulette ──────────────────────────────────────────────────────────

/** Mock /roulette/init to return a valid session. */
async function mockRouletteInit(context) {
  await context.route('**/api/v1/roulette/init', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeRouletteInitResponse()),
    }),
  );
}

/** Mock /roulette/spin to return a result. */
async function mockRouletteSpin(context, overrides) {
  await context.route('**/api/v1/roulette/spin', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeRouletteSpinResponse(overrides)),
    }),
  );
}

/** Mock /american-roulette/init to return a valid session. */
async function mockAmericanRouletteInit(context) {
  await context.route('**/api/v1/american-roulette/init', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeAmericanRouletteInitResponse()),
    }),
  );
}

/** Mock /american-roulette/spin to return a result. */
async function mockAmericanRouletteSpin(context, overrides) {
  await context.route('**/api/v1/american-roulette/spin', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeAmericanRouletteSpinResponse(overrides)),
    }),
  );
}

// ── History ───────────────────────────────────────────────────────────

/** Mock /history endpoint. */
async function mockHistory(context, overrides) {
  await context.route('**/api/v1/history?*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeHistoryResponse(overrides)),
    }),
  );
  // Also match without query params
  await context.route('**/api/v1/history', (route) => {
    if (route.request().url().includes('?')) return route.fallback();
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeHistoryResponse(overrides)),
    });
  });
}

/** Mock /history/:id round detail endpoint. */
async function mockRoundDetail(context, overrides) {
  await context.route('**/api/v1/history/spin_*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(makeRoundDetailResponse(overrides)),
    }),
  );
}

// ── Convenience bundles ────────────────────────────────────────────────

/** Set up all mocks needed for authenticated game tests. */
async function mockGameApis(context) {
  await mockAuth(context);
  await mockGameInit(context);
  await mockSpin(context);
  await mockImages(context);
}

/** Set up mocks for European roulette tests. */
async function mockRouletteApis(context) {
  await mockAuth(context);
  await mockRouletteInit(context);
  await mockRouletteSpin(context);
  await mockImages(context);
}

/** Set up mocks for American roulette tests. */
async function mockAmericanRouletteApis(context) {
  await mockAuth(context);
  await mockAmericanRouletteInit(context);
  await mockAmericanRouletteSpin(context);
  await mockImages(context);
}

/** Set up mocks for history page tests. */
async function mockHistoryApis(context) {
  await mockAuth(context);
  await mockHistory(context);
  await mockRoundDetail(context);
  await mockImages(context);
}

module.exports = {
  mockAuth,
  mockAuthFailure,
  mockLogin,
  mockGameInit,
  mockSpin,
  mockImages,
  mockRegister,
  mockLoginError,
  mockLogout,
  mockSpinError,
  mockGameInitError,
  mockRouletteInit,
  mockRouletteSpin,
  mockAmericanRouletteInit,
  mockAmericanRouletteSpin,
  mockHistory,
  mockRoundDetail,
  mockGameApis,
  mockRouletteApis,
  mockAmericanRouletteApis,
  mockHistoryApis,
};
