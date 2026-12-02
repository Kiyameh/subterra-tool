import { GoogleSignInButton } from "@/features/authentication/components/google-sign-in-button/GoogleSignInButton";
import { getSessionUser } from "@/features/authentication/services/get-session-user";
import { INVITE_QUERY_PARAM } from "@/features/authorization/authorization.config";
import { RedeemInviteForm } from "@/features/authorization/components/redeem-invite-form/RedeemInviteForm";

interface InvitarContentProps {
  searchParams: Promise<{ [INVITE_QUERY_PARAM]?: string | string[] }>;
}

function readInviteToken(value: string | string[] | undefined): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (Array.isArray(value) && value[0]?.trim()) return value[0].trim();
  return null;
}

/**
 * @description Canje de invitación según código de URL y sesión de servidor.
 */
export async function InvitarContent({ searchParams }: InvitarContentProps) {
  const params = await searchParams;
  const token = readInviteToken(params[INVITE_QUERY_PARAM]);
  const sessionUser = await getSessionUser();

  if (!token)
    return (
      <p className="text-muted-foreground mt-3 max-w-prose text-sm">
        Falta el código de invitación.
      </p>
    );

  if (!sessionUser)
    return (
      <>
        <p className="text-muted-foreground mt-3 max-w-prose text-sm">
          Identifícate con Google para canjear esta invitación. El enlace se
          conserva en esta página.
        </p>
        <GoogleSignInButton
          className="mt-4 items-start"
          errorClassName="max-w-prose"
        />
      </>
    );

  return (
    <>
      <p className="text-muted-foreground mt-3 max-w-prose text-sm">
        Al unirte entrarás como lector. Quien tenga este enlace puede usarlo una
        sola vez.
      </p>
      <RedeemInviteForm token={token} />
    </>
  );
}
