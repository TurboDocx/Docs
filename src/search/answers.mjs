// Short answers to the questions search cannot answer with a page alone. People get them as a card,
// agents as the first result. `quotes` are words the page must contain, so an answer cannot drift
// from its page (scripts/search-core.test.mjs). When one fires: answerFor() in core.mjs.
export const ANSWERS = [
  {
    needs: ['password'],
    allows: 'reset forgot forgotten change lost new account login log in sign turbodocx',
    title: 'Forgot your password',
    text: 'Enter your email on the sign-in page, then click Forgot password? on the Enter your password page. If your company uses single sign-on, there is no TurboDocx password to reset: use your identity provider.',
    action: 'Open Sign in or create an account',
    page: '/docs',
    anchor: 'sign-in-or-create-an-account',
    quotes: ['**Forgot password?**', '**Enter your password** page', 'there is no TurboDocx password to reset'],
  },
  {
    needs: ['api key', 'apikey', 'organization id', 'org id'],
    allows: 'credential token get find generate create new make see show copy turbodocx turbosign turboquote',
    title: 'Find your API key and organization ID',
    text: 'In the TurboDocx app, click your account avatar, then Settings. API keys is under Developers. Your organization ID is on the Features and integrations page.',
    action: 'Open How to Get Your Credentials',
    page: '/docs/SDKs',
    anchor: 'how-to-get-your-credentials',
    quotes: ['Click your account avatar, then click **Settings**', '**API keys** (under **Developers**)', '**Features and integrations** page'],
  },
  {
    needs: ['price', 'plans', 'subscription'],
    allows: 'monthly month year free trial turbodocx turbosign turboquote api list much',
    title: 'Plans and prices are on turbodocx.com',
    text: 'These docs explain how to use TurboDocx. Plans, limits and prices are on the pricing page.',
    action: 'Open turbodocx.com/pricing',
    href: 'https://www.turbodocx.com/pricing',
  },
];
