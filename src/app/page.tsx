import { DatabaseConnectionCheck } from "@/components/database-connection-check/DatabaseConnectionCheck";

export default function Home() {
  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Inicio</h1>
      <DatabaseConnectionCheck />
    </>
  );
}
