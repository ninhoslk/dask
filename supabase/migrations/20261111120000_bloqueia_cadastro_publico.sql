-- Cadastro público fechado no próprio banco. O painel do Supabase deixa o
-- cadastro aberto por padrão; uma conta criada assim não tem acesso a nada
-- (RLS + tabela admins), mas nem deveria existir. Esta regra recusa a conta
-- criada pela API pública (e-mail ainda não confirmado e sem convite).
-- Continuam funcionando: "Add user" com Auto Confirm e convites pelo painel
-- do Supabase, que já criam a conta confirmada ou convidada.
create or replace function privado.recusar_cadastro_publico()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email_confirmed_at is null and new.invited_at is null and new.phone_confirmed_at is null then
    raise exception 'Cadastro público desativado. Peça acesso à equipe do colégio.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;
revoke all on function privado.recusar_cadastro_publico() from public, anon, authenticated;

drop trigger if exists recusar_cadastro_publico on auth.users;
create trigger recusar_cadastro_publico
  before insert on auth.users
  for each row execute function privado.recusar_cadastro_publico();
