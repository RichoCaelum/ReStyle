import { Link } from 'react-router-dom';
import { MapPin, Scale, ArrowUpRight } from 'lucide-react';
import type { MaterialStatus, TextileMaterial } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

const STATUS_STYLES: Record<MaterialStatus, string> = {
  Available: 'bg-[#DCE4DE] text-[#1A362B] border-[#7E9484]/40',
  'Under Verification': 'bg-[#EAE3D5] text-[#6E5442] border-[#6E5442]/30',
  Reserved: 'bg-[#F3E9D2] text-[#7A561E] border-[#7A561E]/25',
  Sold: 'bg-[#E5E5E3] text-[#555856] border-[#555856]/25',
};

export function MaterialCard({ material }: { material: TextileMaterial }) {
  return (
    <article className="group bg-white rounded-2xl border border-[#EAE3D5] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_14px_34px_rgba(26,54,43,0.07)]">
      <div className="relative aspect-[16/11] bg-[#EAE3D5]/50 overflow-hidden">
        <Link to={`/marketplace/${material.id}`} className="block w-full h-full">
          <ImageWithFallback
            src={material.images[0]}
            alt={material.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${STATUS_STYLES[material.status]}`}
          >
            {material.status}
          </span>
          <span className="bg-[#1C1E1D]/80 text-[#F7F4EE] text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full">
            Contoh Data
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#7E9484]">
              {material.fabricType}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#1C1E1D]/75">
              <span
                className="w-3 h-3 rounded-full border border-[#1C1E1D]/20 shrink-0"
                style={{ backgroundColor: material.colorHex }}
              />
              {material.color}
            </span>
          </div>

          <Link to={`/marketplace/${material.id}`}>
            <h3 className="font-editorial text-2xl font-semibold text-[#1C1E1D] group-hover:text-[#1A362B] transition-colors leading-snug">
              {material.name}
            </h3>
          </Link>

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-[#1C1E1D]/75">
            <div className="inline-flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[#6E5442] shrink-0" />
              <span className="truncate">{material.weightLabel}</span>
            </div>
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#6E5442] shrink-0" />
              <span className="truncate">{material.location}</span>
            </div>
          </div>

          <p className="text-xs text-[#6E5442] bg-[#F7F4EE] px-3 py-2 rounded-lg border border-[#EAE3D5]/80">
            Kondisi: <strong className="font-medium text-[#1C1E1D]">{material.condition}</strong>
          </p>
        </div>

        <div className="pt-3 border-t border-[#EAE3D5]/70 flex items-center justify-between gap-3">
          <span className="text-[11px] text-[#1C1E1D]/65 truncate">
            {material.priceOfferMethod}
          </span>
          <Link
            to={`/marketplace/${material.id}`}
            className="shrink-0 inline-flex items-center gap-1 bg-[#1A362B] hover:bg-[#12261E] text-[#F7F4EE] text-xs font-medium px-4 py-2 rounded-full transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
