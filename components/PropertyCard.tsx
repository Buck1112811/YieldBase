import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  showEnquire?: boolean;
  onEnquire?: (property: Property) => void;
}

const formatPrice = (price: number, currency: string) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency || 'GBP',
    maximumFractionDigits: 0,
  }).format(price);

export default function PropertyCard({ property, showEnquire = true, onEnquire }: PropertyCardProps) {
  const isHighYield = property.isHighYield ?? ((property.yield || 0) >= 8);
  const imageUrl = property.image || property.images?.[0] || 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800';

  return (
    <div className="bg-card-bg rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <div className="relative h-[220px] w-full">
        <Image
          src={imageUrl}
          alt={property.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {isHighYield && (
          <div className="absolute top-3 right-3 bg-yield-high-bg text-yield-high-text px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <span role="img" aria-label="high yield">
              🔥
            </span>
            High Yield
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="text-sm text-text-muted mb-1">
          {property.city}, {property.postcode}
        </div>
        <h3 className="text-lg font-heading font-semibold text-text-dark mb-2 line-clamp-2">
          {property.title}
        </h3>
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-heading font-bold text-primary-navy">
            {formatPrice(property.price, property.currency)}
          </div>
          {property.yield && (
            <div className="text-right">
              <div className="text-sm text-text-muted">Yield</div>
              <div className="text-lg font-semibold text-accent-gold">{property.yield.toFixed(1)}%</div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
          <span>{property.beds} bed</span>
          {property.baths !== undefined && <span>{property.baths} bath</span>}
        </div>
        <div className="flex gap-2">
          <Link
            href={`/properties/${property.id}`}
            className="flex-1 bg-primary-navy text-white px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors text-center"
          >
            View Details
          </Link>
          {showEnquire && (
            <button
              onClick={() => onEnquire?.(property)}
              className="flex-1 bg-accent-gold text-primary-navy px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
            >
              Enquire
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

