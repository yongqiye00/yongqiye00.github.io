"use client";

import type { Publication } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, FileText, Github, Calendar, FileImage, BookOpen, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import { hoverLift } from "@/lib/animations";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface PublicationCardProps {
  publication: Publication;
  featured?: boolean;
}

const PublicationCard = ({ publication, featured = false }: PublicationCardProps & { index?: number }) => {
  const [aspectRatio, setAspectRatio] = useState<number | undefined>();
  const [showBibtex, setShowBibtex] = useState(false);
  const [copiedBibtex, setCopiedBibtex] = useState(false);

  const formatDate = (year: number) => {
    return year.toString();
  };



  const getVenueAbbreviation = (venue: string) => {
    const abbreviations: Record<string, string> = {
      "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
      "Proceedings of the IEEE/CVF International Conference on Computer Vision": "IEEE/CVF International Conference on Computer Vision (ICCV)",
      "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
      "Proceedings of the European Conference on Computer Vision": "European Conference on Computer Vision (ECCV)",
      "Advances in Neural Information Processing Systems": "Advances in Neural Information Processing Systems (NeurIPS)",
      "International Conference on Machine Learning": "International Conference on Machine Learning (ICML)",
      "Association for Computational Linguistics": "Association for Computational Linguistics (ACL)",
      "International Conference on Learning Representations": "International Conference on Learning Representations (ICLR)",
    };
    return abbreviations[venue] || venue;
  };

  const hasThumbnail = publication.image && publication.image.length > 0;
  const thumbnailTarget = publication.pdf_url || publication.project_url;
  const hasBibtex = Boolean(publication.bibtex?.trim());
  const presentationLabel =
    publication.presentation_type === "oral"
      ? "Oral"
      : publication.presentation_type === "highlight"
        ? "Highlight"
        : null;
  const presentationClassName =
    "border-[rgb(137,11,13)]/15 bg-[rgb(137,11,13)]/8 text-[rgb(137,11,13)]";

  const handleCopyBibtex = async () => {
    if (!publication.bibtex) return;

    await navigator.clipboard.writeText(publication.bibtex);
    setCopiedBibtex(true);
    window.setTimeout(() => setCopiedBibtex(false), 1800);
  };

  return (
    <motion.div
      whileHover={hoverLift}
    >
      <Card
        className={`
          p-4 sm:p-6 hover:shadow-md transition-all duration-300 border-slate-200
          ${featured ? 'ring-2 ring-indigo-50 bg-indigo-50/20' : 'bg-white'}
        `}
      >
        <div className="flex flex-col md:flex-row gap-5 md:gap-8">
          {/* Left Column - Thumbnail */}
          <div className="min-w-0 md:flex-shrink-0 flex items-center">
            {hasThumbnail ? (
              thumbnailTarget ? (
                <Link
                  href={thumbnailTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full md:w-auto group"
                >
                  <div
                    className="relative w-full md:w-[290px] max-h-[200px] rounded-xl overflow-hidden border border-slate-200 bg-slate-50 group-hover:border-slate-300 transition-colors"
                    style={aspectRatio ? { aspectRatio } : { aspectRatio: '4/3' }}
                  >
                    <Image
                      src={publication.image!}
                      alt={publication.title}
                      fill
                      className="object-contain"
                      onLoad={(e) => {
                        const img = e.currentTarget;
                        setAspectRatio(img.naturalWidth / img.naturalHeight);
                      }}
                    />
                  </div>
                </Link>
              ) : (
                <div className="block w-full md:w-auto">
                  <div
                    className="relative w-full md:w-[290px] max-h-[200px] rounded-xl overflow-hidden border border-slate-200 bg-slate-50 transition-colors"
                    style={aspectRatio ? { aspectRatio } : { aspectRatio: '4/3' }}
                  >
                    <Image
                      src={publication.image!}
                      alt={publication.title}
                      fill
                      className="object-contain"
                      onLoad={(e) => {
                        const img = e.currentTarget;
                        setAspectRatio(img.naturalWidth / img.naturalHeight);
                      }}
                    />
                  </div>
                </div>
              )
            ) : (
              <div className="relative w-full md:w-[290px] aspect-[4/3] rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center">
                <FileImage className="h-10 w-10 text-slate-300" />
              </div>
            )}
          </div>

          {/* Right Column - Content */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Title */}
            <h3 className="text-xl font-serif font-semibold text-slate-900 leading-tight mb-3 md:max-w-[95%]">
              {publication.title}
            </h3>

            {/* Authors */}
            <div className="flex flex-wrap items-center text-base text-slate-700 mb-3">
              {publication.authors.map((author, index) => (
                <span key={`author-${index}`} className="inline">
                  {author.is_highlight ? (
                    <span key={`name-${index}`} className="font-semibold text-slate-900">
                      {author.name}
                    </span>
                  ) : (
                    <span key={`name-${index}`}>{author.name}</span>
                  )}
                  {author.equal_contribution && <span className="text-slate-500 ml-0.5">#</span>}
                  {index < publication.authors.length - 1 && (
                    <span key={`sep-${index}`} className="text-slate-400 mr-0.5">,</span>
                  )}
                </span>
              ))}
            </div>

            {publication.authors.some((author) => author.equal_contribution) && (
              <p className="text-xs text-slate-500 mb-3"># Equal contribution</p>
            )}

            {/* Venue and Year */}
            <div className="flex flex-wrap items-center gap-3 text-sm mb-1">
              <span className="text-slate-700 font-medium">
                {getVenueAbbreviation(publication.venue)}
              </span>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600">
                  {formatDate(publication.year)}
                </span>
              </div>
              {presentationLabel && (
                <Badge
                  variant="outline"
                  className={`uppercase tracking-[0.08em] ${presentationClassName}`}
                >
                  {presentationLabel}
                </Badge>
              )}
            </div>

            {/* Tags - Only show 2-3 most relevant */}
            {publication.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2 mb-4">
                {publication.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs bg-slate-50 border-slate-200 text-slate-600">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Action Links - Unified lightweight style */}
            <div className="flex flex-wrap items-center gap-1 text-sm text-slate-600 pt-2 border-t border-slate-100">
              {publication.pdf_url && (
                <a
                  href={publication.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-indigo-500 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 mr-1" />
                  PDF
                </a>
              )}
              {publication.pdf_url && publication.code_url && (
                <span className="text-slate-300 mx-1">·</span>
              )}
              {publication.code_url && (
                <a
                  href={publication.code_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-indigo-500 transition-colors"
                >
                  <Github className="h-3.5 w-3.5 mr-1" />
                  Code
                </a>
              )}
              {publication.project_url && (
                <>
                  {(publication.pdf_url || publication.code_url) && (
                    <span className="text-slate-300 mx-1">·</span>
                  )}
                  <a
                    href={publication.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-indigo-500 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5 mr-1" />
                    Project
                  </a>
                </>
              )}
              {hasBibtex && (
                <>
                  {(publication.pdf_url || publication.code_url || publication.project_url) && (
                    <span className="text-slate-300 mx-1">·</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowBibtex((current) => !current)}
                    aria-expanded={showBibtex}
                    className="flex items-center hover:text-indigo-500 transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5 mr-1" />
                    BibTeX
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        {hasBibtex && showBibtex && (
          <div className="mt-3 min-w-0 max-w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50 md:ml-[322px]">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-3 py-2">
              <span className="text-xs font-medium text-slate-700">BibTeX</span>
              <button
                type="button"
                onClick={handleCopyBibtex}
                className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-indigo-500 transition-colors"
              >
                {copiedBibtex ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedBibtex ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words p-3 text-[11px] leading-relaxed text-slate-700">
              <code>{publication.bibtex}</code>
            </pre>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default PublicationCard;
