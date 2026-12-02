import { GenerateInvitePanel } from "@/features/authorization/components/generate-invite-panel/GenerateInvitePanel";
import { MembersList } from "@/features/authorization/components/members-list/MembersList";
import { guardAdminPage } from "@/features/authorization/services/guard-admin-page";
import { listClubMembers } from "@/features/authorization/services/list-club-members";

/**
 * @description Contenido de Miembros según sesión y rol de administración.
 */
export async function MiembrosContent() {
  const access = await guardAdminPage();
  if (!access.ok) return access.content;

  const members = await listClubMembers();

  return (
    <>
      <MembersList members={members} />
      <GenerateInvitePanel />
    </>
  );
}
