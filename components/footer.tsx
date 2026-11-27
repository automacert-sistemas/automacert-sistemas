"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
// data
import { navLinks } from "@/data/nav-links";
// assets
import Logo from "@/public/logos/logo-01.png";
import smLogo from "@/public/logos/logo-02.png";
import { Separator } from "./ui/separator";

const CONTACT_EMAILS = [
	"suporte@automacertsistemas.com.br",
	"comercial@automacertsistemas.com.br",
	"certificado@automacertsistemas.com.br",
];

const CONTACT_PHONES = [
	{ sector: "Suporte", display: "(88) 3523-3951", digits: "558835233951" },
	{ sector: "Certificado", display: "(88) 3532-0974", digits: "558835320974" },
	{ sector: "Financeiro", display: "(88) 3521-4319", digits: "558835214319" },
	{ sector: "Comercial", display: "(88) 9956-1631", digits: "558899561631" },
];

function buildWhatsappUrl(digits: string, sector: string) {
	const message = `Olá, gostaria de falar com o setor ${sector} da empresa Automacert Sistemas`;
	return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

async function copyToClipboard(text: string) {
	if (navigator.clipboard?.writeText) {
		await navigator.clipboard.writeText(text);
		return;
	}

	// Fallback for non-secure contexts where navigator.clipboard is unavailable
	const textarea = document.createElement("textarea");
	textarea.value = text;
	textarea.style.position = "fixed";
	textarea.style.opacity = "0";
	document.body.appendChild(textarea);
	textarea.select();
	const copied = document.execCommand("copy");
	document.body.removeChild(textarea);

	if (!copied) {
		throw new Error("Copy command failed");
	}
}

export default function Footer() {
	async function handleCopyEmail(email: string) {
		try {
			await copyToClipboard(email);
			toast.success("E-mail copiado!", {
				description: `${email} copiado para a área de transferência.`,
			});
		} catch {
			toast.error("Não foi possível copiar o e-mail.");
		}
	}
	return (
		<footer className="min-w-full grid place-items-center bg-slate-200">
			<div className="w-full max-w-container min-h-full flex flex-col items-center justify-center p-7 gap-5">
				{/* main content */}
				<div className="w-full grid grid-cols-1 lg:grid-cols-4 items-center lg:items-start justify-items-center lg:justify-items-start gap-8">
					{/* image */}
					<div className="w-52 lg:w-28 mx-auto lg:mx-0">
						<Link href={"/"}>
							<Image
								src={Logo}
								alt=""
								className="hidden lg:flex w-full object-contain"
							/>
							<Image
								src={smLogo}
								alt=""
								className="lg:hidden w-full object-contain"
							/>
						</Link>
					</div>

					{/* links */}
					<div className="flex flex-col items-center justify-center lg:items-start gap-5">
						<h4 className="min-sm:max-md:text-2xl text-xl text-slate-900 font-semibold">
							Links
						</h4>
						<nav className="flex flex-col gap-2.5 items-center justify-center lg:items-start">
							{navLinks.map(({ id, label }) => (
								<Link
									key={id}
									href={id}
									className="min-sm:max-md:text-lg hover:text-primary text-slate-700"
								>
									{label}
								</Link>
							))}
						</nav>
					</div>

					{/* contact */}
					<div className="w-full flex flex-col lg:col-span-2 items-center justify-center lg:items-start gap-5">
						<h4 className="min-sm:max-md:text-2xl text-xl text-slate-900 font-semibold">
							Contato
						</h4>
						{/* infos */}
						<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto] items-start justify-items-center lg:justify-items-start gap-6 sm:gap-4 lg:gap-2.5">
							{/* address */}
							<div className="flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 min-w-0 text-center lg:text-left">
								<MapPin className="min-sm:max-md:size-5 size-4 shrink-0 lg:mt-0.5 text-slate-900" />
								<Link
									href={"https://maps.app.goo.gl/mjvonTAZzaPTGoXQ7"}
									target="_blank"
									className="min-sm:max-md:text-base text-sm text-slate-700 hover:text-primary transition-colors text-wrap"
								>
									R. Tristão Gonçalves, 482 - Centro, <br /> Crato - CE
									63100-100
								</Link>
							</div>

							{/* emails */}
							<div className="flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 min-w-0">
								<Mail className="min-sm:max-md:size-5 size-4 shrink-0 lg:mt-0.5 text-slate-900" />
								<div className="flex flex-col items-center lg:items-start justify-start min-sm:max-md:text-base text-sm text-slate-700 gap-1 min-w-0">
									{CONTACT_EMAILS.map((email) => (
										<button
											key={email}
											type="button"
											onClick={() => handleCopyEmail(email)}
											title="Clique para copiar o e-mail"
											className="hover:text-primary transition-colors cursor-pointer text-center lg:text-left break-all sm:break-normal"
										>
											{email}
										</button>
									))}
								</div>
							</div>

							{/* phones */}
							<div className="flex flex-col lg:flex-row sm:col-span-2 items-center lg:items-start justify-center lg:justify-start gap-2 min-w-0">
								<Phone className="min-sm:max-md:size-5 size-4 shrink-0 lg:mt-0.5 text-slate-900" />
								<div className="flex flex-col items-center lg:items-start justify-start min-sm:max-md:text-base text-sm text-slate-700 gap-1">
									{CONTACT_PHONES.map(({ sector, display, digits }) => (
										<Link
											key={sector}
											href={buildWhatsappUrl(digits, sector)}
											target="_blank"
											rel="noopener noreferrer"
											className="hover:text-primary transition-colors text-center lg:text-left"
										>
											{sector}: {display}
										</Link>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>

				<Separator className="w-2/3 lg:w-1/2 bg-slate-300" />

				{/* company info */}
				<div className="flex flex-col items-center justify-center text-center lg:flex-row gap-1 text-sm text-slate-500">
					<span>
						© 2025 AUTOMATEC AUTOMACAO COMERCIAL E TECNOLOGIA DA INFORMACAO
						LTDA.
					</span>
					<span>Todos os direitos reservados.</span>
					<span>CNPJ 23.785.312/0001-53.</span>
				</div>
			</div>
		</footer>
	);
}
