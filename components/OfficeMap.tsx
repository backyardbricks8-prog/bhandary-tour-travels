'use client';

import { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/config';

interface OfficeMapProps {
  mapsApiKey: string;
}

export function OfficeMap({ mapsApiKey }: OfficeMapProps) {
  const [infoOpen, setInfoOpen] = useState(true);

  if (!mapsApiKey) {
    return (
      <div className="h-[380px] sm:h-[440px] w-full rounded-md border border-[#E5E3DC] bg-[#101820] text-white p-8 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D6B77A]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>New Delhi, India</span>
          </div>
          <h3 className="font-serif text-2xl font-semibold">{BUSINESS_INFO.name}</h3>
          <p className="text-sm text-white/80 max-w-md leading-relaxed">
            {BUSINESS_INFO.address}
          </p>
          <p className="text-xs text-white/70 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#D6B77A]" aria-hidden="true" />
            <span>Closing time: {BUSINESS_INFO.closingTime}</span>
          </p>
        </div>

        <div>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#D6B77A] text-[#111111] font-semibold text-xs uppercase tracking-wider hover:bg-[#E3C88E] transition-colors"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] sm:h-[440px] w-full rounded-md overflow-hidden border border-[#E5E3DC] shadow-sm bg-[#101820]">
      <APIProvider apiKey={mapsApiKey} language="en" region="IN">
        <GoogleMap
          defaultCenter={BUSINESS_INFO.coordinates}
          defaultZoom={15}
          mapId="DEMO_MAP_ID"
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          <AdvancedMarker
            position={BUSINESS_INFO.coordinates}
            title={BUSINESS_INFO.name}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin
              background="#101820"
              glyphColor="#D6B77A"
              borderColor="#D6B77A"
            />
          </AdvancedMarker>

          {infoOpen && (
            <InfoWindow
              position={BUSINESS_INFO.coordinates}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 max-w-[240px] text-[#111111]">
                <p className="font-serif font-semibold text-sm text-[#101820]">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
                <p className="text-xs text-[#101820] mt-1.5 font-medium">
                  Closing time: {BUSINESS_INFO.closingTime}
                </p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#101820] underline underline-offset-2 hover:text-[#BC9958]"
                >
                  <span>Directions in Google Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
