"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  MapPin,
  Package,
  Search,
  Sprout,
  Truck,
} from "lucide-react";
import { FEATURED_HARVEST_LOTS, type HarvestLotPreview } from "@/data/harvests";
import { SRI_LANKAN_DISTRICTS } from "@/data/navigation";
import { formatLkr, formatWeightKg } from "@/lib/utils";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";

export function HomeShowcase() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [onlySurplus, setOnlySurplus] = useState(false);
  const [activeLot, setActiveLot] = useState<HarvestLotPreview | null>(null);
  const [orderKg, setOrderKg] = useState("50");
  const [buyerNote, setBuyerNote] = useState("");
  const [orderError, setOrderError] = useState("");

  const filteredLots = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FEATURED_HARVEST_LOTS.filter((lot) => {
      if (onlySurplus && !lot.isSurplus) {
        return false;
      }
      if (selectedDistrict !== "all" && lot.district !== selectedDistrict) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        lot.title.toLowerCase().includes(query) ||
        lot.district.toLowerCase().includes(query) ||
        lot.farmName.toLowerCase().includes(query) ||
        lot.cropCategory.toLowerCase().includes(query)
      );
    });
  }, [onlySurplus, searchQuery, selectedDistrict]);

  const districtOptions = useMemo(
    () => [
      { value: "all", label: "All Agricultural Districts" },
      ...SRI_LANKAN_DISTRICTS.map((district) => ({
        value: district,
        label: district,
      })),
    ],
    []
  );

  const openReservationModal = (lot: HarvestLotPreview) => {
    setActiveLot(lot);
    setOrderKg(String(Math.min(100, lot.availableKg)));
    setBuyerNote("");
    setOrderError("");
  };

  const handleReserveSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!activeLot) {
      return;
    }

    const parsedKg = Number(orderKg);
    if (!Number.isFinite(parsedKg) || parsedKg <= 0) {
      setOrderError("Enter a valid weight in kilograms.");
      return;
    }
    if (parsedKg > activeLot.availableKg) {
      setOrderError(
        `Requested weight exceeds available stock (${formatWeightKg(activeLot.availableKg)}).`
      );
      return;
    }

    const totalAmount = formatLkr(parsedKg * activeLot.pricePerKgLkr, 0);
    const reservedLotTitle = activeLot.title;
    setActiveLot(null);

    toast({
      variant: "success",
      title: `Reserved ${formatWeightKg(parsedKg)} of ${reservedLotTitle}`,
      description: `Estimated farm-gate total ${totalAmount}. Grower dispatch confirmation queued.`,
    });
  };

  return (
    <div className="bg-ivory">
      <section className="border-b border-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="paddy" dot>
                  Direct Farm-to-Market
                </Badge>
                <Badge variant="amber">Maha &amp; Yala Seasonal Ledger</Badge>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-ink leading-[1.08]">
                Fresh Sri Lankan harvests, traded directly from soil to table.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-ink-muted leading-relaxed">
                Aswenna connects verified smallholder farmers and regional collectives
                directly with commercial kitchens, grocers, and wholesalers—preserving
                farm-gate earnings while rescuing perishable surplus before spoilage.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => {
                    const target = document.getElementById("harvest-ledger");
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Browse Today&apos;s Harvests
                </Button>
                <Button
                  variant="accent"
                  size="lg"
                  leftIcon={<Clock className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => {
                    setOnlySurplus(true);
                    const target = document.getElementById("harvest-ledger");
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Rescue Surplus Lots
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-warm max-w-xl">
                <div>
                  <p className="text-xs uppercase tracking-[0.08em] text-ink-muted font-medium">
                    Farm-Gate Share
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-paddy tabular-nums">
                    92%
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.08em] text-ink-muted font-medium">
                    Active Hubs
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-ink tabular-nums">
                    10
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.08em] text-ink-muted font-medium">
                    Surplus Window
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-terracotta tabular-nums">
                    &lt; 12h
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card variant="default" padding="lg" className="border-warm-strong">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="terracotta" dot>
                      Urgent Surplus Dispatch
                    </Badge>
                    <span className="font-mono text-xs text-terracotta font-semibold tabular-nums">
                      05h 40m left
                    </span>
                  </div>
                  <CardTitle className="text-2xl mt-2">
                    Nuwara Eliya Upcountry Carrots
                  </CardTitle>
                  <CardDescription>
                    Kandapola Terrace Growers · Harvested 05:30 IST
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-linen p-4 border border-warm">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.08em] text-ink-muted font-medium">
                        Surplus Rate
                      </span>
                      <p className="mt-0.5 font-mono text-xl font-semibold text-paddy tabular-nums">
                        {formatLkr(165, 0)}
                        <span className="text-xs font-normal text-ink-muted"> / kg</span>
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.08em] text-ink-muted font-medium">
                        Available Lot
                      </span>
                      <p className="mt-0.5 font-mono text-xl font-semibold text-ink tabular-nums">
                        {formatWeightKg(420)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-xs text-ink-muted">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-paddy shrink-0" aria-hidden="true" />
                      <span>Pickup at Kandapola Collection Point or Colombo lane truck</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="h-3.5 w-3.5 text-harvest-amber shrink-0" aria-hidden="true" />
                      <span>Zero-middleman direct farm-gate clearing rate</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <span className="text-xs text-ink-muted">
                    Packed in 20 kg breathable crates
                  </span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => openReservationModal(FEATURED_HARVEST_LOTS[1])}
                  >
                    Reserve Lot
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="harvest-ledger" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-paddy">
              Daily Harvest Ledger
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink tracking-tight">
              Verified Regional Harvest Lots
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full md:w-auto md:min-w-[540px]">
            <Input
              placeholder="Search crop or grower..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              leftElement={<Search className="h-4 w-4" aria-hidden="true" />}
              aria-label="Search crops or growers"
            />
            <Select
              value={selectedDistrict}
              onChange={(event) => setSelectedDistrict(event.target.value)}
              options={districtOptions}
              aria-label="Filter by Sri Lankan district"
            />
            <Button
              variant={onlySurplus ? "accent" : "outline"}
              onClick={() => setOnlySurplus((prev) => !prev)}
              leftIcon={<Clock className="h-4 w-4" aria-hidden="true" />}
            >
              {onlySurplus ? "Surplus Only" : "All Lots"}
            </Button>
          </div>
        </div>

        {filteredLots.length === 0 ? (
          <EmptyState
            icon={<Sprout className="h-5 w-5" aria-hidden="true" />}
            title="No harvest lots match your current filter"
            description="Adjust your district selection or clear the surplus-only filter to view fresh harvests ready across Sri Lanka."
            action={
              <Button
                variant="primary"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDistrict("all");
                  setOnlySurplus(false);
                }}
              >
                Reset Exchange Filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLots.map((lot) => (
              <Card
                key={lot.id}
                variant={lot.isSurplus ? "accent" : "interactive"}
                padding="md"
                className="flex flex-col justify-between"
              >
                <div>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={lot.isSurplus ? "terracotta" : "paddy"}
                        size="sm"
                        dot
                      >
                        {lot.grade}
                      </Badge>
                      <span
                        className={
                          lot.isSurplus
                            ? "font-mono text-xs font-semibold text-terracotta tabular-nums"
                            : "font-mono text-xs text-ink-muted tabular-nums"
                        }
                      >
                        {lot.countdownLabel}
                      </span>
                    </div>

                    <CardTitle className="mt-2">{lot.title}</CardTitle>
                    <CardDescription>{lot.farmName}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="flex items-baseline justify-between rounded-lg bg-ivory px-3.5 py-2.5 border border-warm">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.06em] text-ink-muted block">
                          Farm-Gate Price
                        </span>
                        <span className="font-mono text-lg font-semibold text-paddy tabular-nums">
                          {formatLkr(lot.pricePerKgLkr, 0)}
                        </span>
                        <span className="text-xs text-ink-muted"> / kg</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] uppercase tracking-[0.06em] text-ink-muted block">
                          Stock
                        </span>
                        <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                          {formatWeightKg(lot.availableKg)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-paddy" aria-hidden="true" />
                        {lot.district}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Package className="h-3.5 w-3.5 text-harvest-amber" aria-hidden="true" />
                        {lot.harvestedWindow}
                      </span>
                    </div>
                  </CardContent>
                </div>

                <CardFooter>
                  <Badge variant="neutral" size="sm">
                    {lot.cropCategory}
                  </Badge>
                  <Button
                    variant={lot.isSurplus ? "accent" : "primary"}
                    size="sm"
                    onClick={() => openReservationModal(lot)}
                  >
                    Reserve Lot
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>

      <Modal
        isOpen={Boolean(activeLot)}
        onClose={() => setActiveLot(null)}
        title={activeLot ? `Reserve ${activeLot.title}` : undefined}
        description={
          activeLot
            ? `${activeLot.farmName} · ${activeLot.district} · ${formatLkr(activeLot.pricePerKgLkr, 0)} / kg`
            : undefined
        }
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setActiveLot(null)}>
              Cancel
            </Button>
            <Button type="submit" form="reserve-lot-form" variant="primary">
              Confirm Direct Reservation
            </Button>
          </>
        }
      >
        {activeLot && (
          <form
            id="reserve-lot-form"
            onSubmit={handleReserveSubmit}
            className="flex flex-col gap-4"
          >
            <Input
              label="Quantity to Reserve (kg)"
              type="number"
              min={1}
              max={activeLot.availableKg}
              step="1"
              required
              value={orderKg}
              onChange={(event) => {
                setOrderKg(event.target.value);
                setOrderError("");
              }}
              error={orderError}
              hint={`Maximum available in this harvest lot: ${formatWeightKg(activeLot.availableKg)}`}
              className="font-mono tabular-nums"
              rightElement={<span className="text-xs font-mono">kg</span>}
            />

            <Textarea
              label="Pickup or Transport Notes"
              placeholder="Specify preferred Economic Centre drop-off, crate requirements, or morning pickup window..."
              maxLength={240}
              showCount
              value={buyerNote}
              onChange={(event) => setBuyerNote(event.target.value)}
            />

            <div className="rounded-xl bg-linen border border-warm px-4 py-3 flex items-center justify-between text-sm">
              <span className="text-ink-muted">Estimated Harvest Total</span>
              <span className="font-mono text-base font-semibold text-paddy tabular-nums">
                {formatLkr(
                  Math.max(0, Number(orderKg) || 0) * activeLot.pricePerKgLkr,
                  0
                )}
              </span>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
