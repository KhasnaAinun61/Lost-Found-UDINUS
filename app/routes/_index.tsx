import {
  actionErrorMessage,
  useActionMutation,
  useActionQuery,
  useSession,
} from "@agent-native/core/client/hooks";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router";

import {
  ALL_CATEGORIES_LABEL,
  ALL_KINDS_LABEL,
  filterReports,
  type Report,
  type ReportFilters,
} from "../../shared/report-rules";
import { ClaimForm } from "@/components/lost-found/ClaimForm";
import { CatalogSection } from "@/components/lost-found/CatalogSection";
import { GuideSection } from "@/components/lost-found/GuideSection";
import { HeroSection } from "@/components/lost-found/HeroSection";
import { LoginPrompt } from "@/components/lost-found/LoginPrompt";
import { Modal } from "@/components/lost-found/Modal";
import { ReportDetail } from "@/components/lost-found/ReportDetail";
import { ReportForm } from "@/components/lost-found/ReportForm";
import { ServiceSection } from "@/components/lost-found/ServiceSection";
import { SiteHeader } from "@/components/lost-found/SiteHeader";
import { TermsContent } from "@/components/lost-found/TermsContent";
import { Toast } from "@/components/lost-found/Toast";
import { useToastMessage } from "@/hooks/use-toast-message";
import { APP_TITLE } from "@/lib/app-config";
import { readClaimForm, readReportForm } from "@/lib/report-forms";
import { SAMPLE_REPORTS } from "@/lib/lost-found-content";

type ModalKind = "report" | "login" | "detail" | "claim" | "terms";

const MODAL_TITLES: Record<ModalKind, string> = {
  report: "Buat Laporan Baru",
  login: "Akses Civitas Akademika",
  claim: "Klaim Kepemilikan Barang",
  detail: "Detail Laporan",
  terms: "Syarat & Ketentuan",
};

const DEFAULT_FILTERS: ReportFilters = {
  kind: ALL_KINDS_LABEL,
  category: ALL_CATEGORIES_LABEL,
  searchTerm: "",
};

type SubmissionPlan = {
  logLabel: string;
  send: () => Promise<unknown>;
  successMessage: string;
  fallbackErrorMessage: string;
};

export function meta() {
  return [
    { title: `Lost & Found Kampus UDINUS | ${APP_TITLE}` },
    {
      name: "description",
      content: "Temukan dan laporkan barang hilang di lingkungan Universitas Dian Nuswantoro.",
    },
  ];
}

export default function HomeRoute() {
  const reportsQuery = useActionQuery("list-reports", { limit: 40 });
  const createReport = useActionMutation("create-report");
  const createClaim = useActionMutation("create-claim");
  const { session } = useSession();
  const { toast, showToast } = useToastMessage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState<ReportFilters>(DEFAULT_FILTERS);
  const [modal, setModal] = useState<ModalKind | null>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const signedInEmail: string | null = session?.email ?? null;
  const isShowingSampleData = reportsQuery.isError;

  // Admin yang baru login diarahkan ke halamannya sendiri.
  // "?katalog" dipakai saat admin sengaja membuka katalog.
  const roleQuery = useActionQuery("get-my-role", {}, { enabled: !!signedInEmail });
  const isAdmin = (roleQuery.data as { isAdmin?: boolean } | undefined)?.isAdmin === true;
  const wantsCatalog = searchParams.has("katalog");
  useEffect(() => {
    if (signedInEmail && isAdmin && !wantsCatalog) navigate("/admin", { replace: true });
  }, [signedInEmail, isAdmin, wantsCatalog, navigate]);
  const allReports = (reportsQuery.data as Report[] | undefined) ?? (isShowingSampleData ? SAMPLE_REPORTS : []);
  const visibleReports = useMemo(() => filterReports(allReports, filters), [allReports, filters]);
  const catalogErrorMessage = isShowingSampleData
    ? (actionErrorMessage(reportsQuery.error) ?? "Server tidak merespons. Pastikan database lokal sudah dimigrasi.")
    : null;

  const closeModal = () => setModal(null);
  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  function openReportModal(report: Report, nextModal: "detail" | "claim") {
    setSelectedReport(report);
    setModal(nextModal);
  }

  /** Menjalankan pengiriman, lalu memberi tahu pengguna berhasil atau gagal. Mengembalikan true jika berhasil. */
  async function submitWithFeedback(plan: SubmissionPlan): Promise<boolean> {
    try {
      await plan.send();
      showToast(plan.successMessage, "success");
      return true;
    } catch (error) {
      console.error(`[${plan.logLabel}] pengiriman gagal:`, error);
      showToast(actionErrorMessage(error) ?? plan.fallbackErrorMessage, "error");
      return false;
    }
  }

  async function handleReportSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!signedInEmail) return setModal("login");
    const input = readReportForm(new FormData(event.currentTarget));
    const isSaved = await submitWithFeedback({
      logLabel: "create-report",
      send: () => createReport.mutateAsync(input),
      successMessage: "Laporan berhasil dikirim dan masuk ke katalog kampus.",
      fallbackErrorMessage: "Laporan belum dapat dikirim. Pastikan database lokal sudah dimigrasi.",
    });
    if (!isSaved) return;
    reportsQuery.refetch();
    closeModal();
  }

  async function handleClaimSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!signedInEmail || !selectedReport) return setModal("login");
    const input = readClaimForm(new FormData(event.currentTarget), selectedReport.id);
    const isSaved = await submitWithFeedback({
      logLabel: "create-claim",
      send: () => createClaim.mutateAsync(input),
      successMessage: "Klaim tersimpan dan menunggu verifikasi petugas.",
      fallbackErrorMessage: "Klaim belum tersimpan. Pastikan database lokal sudah dimigrasi.",
    });
    if (isSaved) closeModal();
  }

  return (
    <div className="lf-app min-h-screen bg-white text-slate-900">
      <SiteHeader signedInEmail={signedInEmail} />
      <main>
        <HeroSection onCreateReport={() => setModal("report")} />
        <CatalogSection
          reports={visibleReports}
          filters={filters}
          isLoading={reportsQuery.isLoading}
          errorMessage={catalogErrorMessage}
          isShowingSampleData={isShowingSampleData}
          onFiltersChange={setFilters}
          onResetFilters={resetFilters}
          onRetry={() => reportsQuery.refetch()}
          onCreateReport={() => setModal("report")}
          onShowDetail={(report) => openReportModal(report, "detail")}
          onStartClaim={(report) => openReportModal(report, "claim")}
        />
        <GuideSection />
        <ServiceSection onShowTerms={() => setModal("terms")} />
      </main>

      {modal && (
        <Modal title={MODAL_TITLES[modal]} onClose={closeModal}>
          {modal === "report" && <ReportForm isSubmitting={createReport.isPending} onSubmit={handleReportSubmit} onCancel={closeModal} />}
          {modal === "login" && <LoginPrompt />}
          {modal === "terms" && <TermsContent />}
          {modal === "detail" && selectedReport && (
            <ReportDetail report={selectedReport} canClaim={!isShowingSampleData} onStartClaim={() => setModal("claim")} />
          )}
          {modal === "claim" && selectedReport && (
            <ClaimForm report={selectedReport} isSubmitting={createClaim.isPending} onSubmit={handleClaimSubmit} onCancel={() => setModal("detail")} />
          )}
        </Modal>
      )}
      <Toast toast={toast} />
    </div>
  );
}