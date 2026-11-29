// The code, paths and numbers drawn in the home page's consoles. They are the same in every language (code is not
// translated), so they live here, not in locales/. Every word a visitor reads is in locales/.
import type { ConsoleChange } from '@/shared/components/console/types';

export const PROJECT = 'my-shop';
export const BRANCH = 'main';

export const COMMANDS = {
  marketplace: 'claude plugin marketplace add DiyarFirasmusa/wajiha-kit',
  marketplaceOut: '✓ Added marketplace wajiha-kit',
  install: 'claude plugin install wajiha-kit@wajiha-kit --scope project',
  installOut: '✓ Installed wajiha-kit · 0 errors',
} as const;

export const HELPER_TOOLS = ['jq', 'Node', 'git'] as const;
export const PROJECT_TREE = [
  'features/orders/',
  'features/customers/',
  'shared/ui/',
  'STRUCTURE.md',
] as const;
export const BUILD_FILES = [
  'app/orders/page.tsx',
  'app/customers/page.tsx',
  'app/products/page.tsx',
  'app/sign-in/page.tsx',
  'messages/ar.json',
] as const;
export const SOURCE_URL = 'github.com/DiyarFirasmusa/wajiha-kit';
export const APP_DOWNLOAD = 'https://claude.com/download';
export const LOCAL_URL = 'localhost:5173';

/** A week of orders, as fractions of the tallest bar (literal class names, so Tailwind sees them). */
export const WEEK_BARS = ['h-2/5', 'h-3/5', 'h-1/2', 'h-3/4', 'h-2/3', 'h-7/8', 'h-full'] as const;

export const BUILD_CHANGES = {
  website: [
    { mark: '+', text: 'features/shop/' },
    {
      mark: '+',
      text: 'ProductCard.tsx',
      add: 64,
      peek: [
        '+ export function ProductCard({ product }) {',
        '+   const { t } = useTranslation()',
        '+   return <Card href={`/shop/${product.slug}`}>',
      ],
    },
    {
      mark: '~',
      text: 'messages/ar.json',
      add: 12,
      del: 2,
      peek: ['-   "shop": "Shop",', '+   "shop": "المتجر",', '+   "addToCart": "أضف إلى السلة",'],
    },
    { mark: '✓', text: '38/38' },
  ],
  dashboard: [
    { mark: '+', text: 'features/orders/' },
    {
      mark: '+',
      text: 'OrdersTable.tsx',
      add: 88,
      peek: [
        '+ const orders = useOrders({ status, search })',
        '+ <DataTable rows={orders.data} columns={columns} />',
        '+ <EmptyState when={!orders.data?.length} />',
      ],
    },
    {
      mark: '~',
      text: 'routes.ts',
      add: 6,
      del: 1,
      peek: [
        '- { path: "/", page: Home },',
        '+ { path: "/", page: Home },',
        '+ { path: "/orders", page: Orders, role: "staff" },',
      ],
    },
    { mark: '✓', text: '41/41' },
  ],
  fullstack: [
    { mark: '+', text: 'features/blog/' },
    {
      mark: '+',
      text: 'admin/posts/',
      add: 140,
      peek: ['+ admin/posts/list.tsx', '+ admin/posts/edit.tsx', '+ admin/posts/posts.test.ts'],
    },
    {
      mark: '~',
      text: 'schema.ts',
      add: 18,
      del: 3,
      peek: [
        '+ export const post = z.object({',
        '+   title: z.string().min(3),',
        '+   body: z.string(), published: z.boolean() })',
      ],
    },
    { mark: '✓', text: '52/52' },
  ],
} as const satisfies Record<string, readonly ConsoleChange[]>;

export const COMPARE_CHANGES = {
  bad: [
    {
      mark: '~',
      text: 'page.tsx',
      add: 212,
      del: 40,
      peek: [
        '+ const data: any = await fetch(url).then(r => r.json())',
        '+ {data.orders.map((o) => <tr>{o.status_code}</tr>)}',
        '- // TODO: handle errors',
      ],
    },
    { mark: '✕', text: '3 errors' },
    { mark: '✕', text: '0 tests' },
  ],
  good: [
    {
      mark: '+',
      text: 'features/orders/',
      add: 186,
      peek: [
        '+ features/orders/api.ts',
        '+ features/orders/OrdersPage.tsx',
        '+ features/orders/orders.test.ts',
      ],
    },
    { mark: '✓', text: '0 errors' },
    { mark: '✓', text: '38/38' },
  ],
} as const satisfies Record<string, readonly ConsoleChange[]>;
