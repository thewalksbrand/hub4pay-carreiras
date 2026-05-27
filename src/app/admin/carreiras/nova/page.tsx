import { AdminHeader } from "@/components/admin/admin-header";
import { JobForm } from "@/components/admin/job-form";

export default function NovaVagaPage() {
  return (
    <>
      <AdminHeader
        title="Nova vaga"
        description="Configure os detalhes da vaga e os campos personalizados do formulário de candidatura."
        breadcrumbs={[
          { label: "Vagas", href: "/admin/carreiras" },
          { label: "Nova" },
        ]}
      />
      <div className="flex-1 px-5 md:px-8 py-6">
        <JobForm />
      </div>
    </>
  );
}
