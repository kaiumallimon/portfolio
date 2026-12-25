// Self-contained zero-dependency stub client for MongoDB migration.
// Every query resolves empty; real data comes from MongoDB via data-service.
interface StubResult {
  data: unknown;
  error: null;
  count?: number;
}

interface StubQuery extends PromiseLike<StubResult> {
  select: (...args: unknown[]) => StubQuery;
  eq: (...args: unknown[]) => StubQuery;
  neq: (...args: unknown[]) => StubQuery;
  order: (...args: unknown[]) => StubQuery;
  or: (...args: unknown[]) => StubQuery;
  in: (...args: unknown[]) => StubQuery;
  ilike: (...args: unknown[]) => StubQuery;
  limit: (...args: unknown[]) => StubQuery;
  range: (...args: unknown[]) => Promise<StubResult>;
  maybeSingle: () => Promise<StubResult>;
  single: () => Promise<StubResult>;
  insert: (...args: unknown[]) => Promise<StubResult>;
  update: (...args: unknown[]) => Promise<StubResult>;
  delete: (...args: unknown[]) => Promise<StubResult>;
}

function createQuery(): StubQuery {
  const query: StubQuery = {
    select: () => query,
    eq: () => query,
    neq: () => query,
    order: () => query,
    or: () => query,
    in: () => query,
    ilike: () => query,
    limit: () => query,
    range: async () => ({ data: [], error: null, count: 0 }),
    maybeSingle: async () => ({ data: null, error: null }),
    single: async () => ({ data: null, error: null }),
    insert: async () => ({ data: null, error: null }),
    update: async () => ({ data: null, error: null }),
    delete: async () => ({ data: null, error: null }),
    then: (onfulfilled, onrejected) =>
      Promise.resolve<StubResult>({ data: [], error: null, count: 0 }).then(
        onfulfilled,
        onrejected
      ),
  };
  return query;
}

export function getServerSupabase() {
  return {
    from: (_table: string) => { void _table; return createQuery(); },
    storage: {
      from: (_bucket: string) => { void _bucket; return {
        remove: async (..._args: unknown[]): Promise<StubResult> => { void _args; return {
          data: null,
          error: null,
        }; },
        upload: async (..._args: unknown[]): Promise<StubResult> => { void _args; return {
          data: null,
          error: null,
        }; },
        getPublicUrl: (_path: string) => { void _path; return { data: { publicUrl: "" } }; },
      }; },
    },
  };
}
