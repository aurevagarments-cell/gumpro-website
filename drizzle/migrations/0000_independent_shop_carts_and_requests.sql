CREATE TABLE public.shop_carts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 session_hash text NOT NULL UNIQUE,
 items jsonb NOT NULL DEFAULT '[]'::jsonb,
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.shop_carts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.shop_carts FROM anon, authenticated;
CREATE TABLE public.availability_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 product_slug text NOT NULL,
 email text NOT NULL,
 consent boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.availability_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.availability_requests FROM anon, authenticated;
CREATE INDEX availability_requests_product_idx ON public.availability_requests(product_slug, created_at DESC);
COMMENT ON TABLE public.shop_carts IS 'Private guest carts accessed only through server session capability; no direct browser access';
COMMENT ON TABLE public.availability_requests IS 'Private stock-interest requests, not an email queue; no public reads';