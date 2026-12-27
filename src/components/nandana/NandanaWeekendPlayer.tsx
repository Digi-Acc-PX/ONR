"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronLeft, ChevronRight, Pause, Play, Plus, Volume2, VolumeX, X } from "lucide-react";
import { useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { CLIPS, LIB, Photo } from "./Photo";
import { btnPrimary } from "./ui";
import { HOMEWARD, MOMENTS, type Day } from "./weekend-moments";
import { weekendMusic } from "./weekend-sound";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/** Each hour opens in the city, then shows its pictures one after another. */
const CITY_MS = 2200;
const SHOT_MS = 3200;
const TICK_MS = 100;
const LAST = MOMENTS.length; // The extra step after the last hour is the drive home.
const DAYS: Day[] = ["Friday", "Saturday", "Sunday"];

const hereMs = (i: number) => Math.max(2, MOMENTS[i].shots.length) * SHOT_MS;

const roundButton =
  "flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70";

export function NandanaWeekendPlayer() {
  const { start, stop } = useNandanaAudio();
  const {
    sanctuaryPrefs,
    toggleLifestyleChip,
    setWeekendOpen,
    scrollToBooking,
    weekendSound,
    setWeekendSound,
  } = useNandanaExperience();

  // Visitors who ask for less motion move through by hand, with no timed changes.
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [wide] = useState(() => window.matchMedia("(orientation: landscape)").matches);
  const [step, setStep] = useState({ index: 0, elapsed: 0 });
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [drained, setDrained] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; at: number } | null>(null);
  const bookingAfterClose = useRef(false);
  const stopSound = useRef(stop);
  stopSound.current = stop;

  const { index, elapsed } = step;
  const home = index === LAST;
  const moment = home ? null : MOMENTS[index];
  const inCity = !home && !calm && elapsed < CITY_MS;
  const stopped = paused || holding;
  const shotIndex = moment
    ? Math.min(
        moment.shots.length - 1,
        Math.max(0, Math.floor((elapsed - (calm ? 0 : CITY_MS)) / SHOT_MS))
      )
    : 0;

  const goTo = useCallback((next: number) => {
    setPaused(false);
    setStep({ index: Math.max(0, Math.min(LAST, next)), elapsed: 0 });
  }, []);

  /** A tap moves on one thing at a time: city, then each picture, then the next hour. */
  const forward = useCallback(() => {
    setPaused(false);
    setStep((s) => {
      if (s.index === LAST) return s;
      const lead = calm ? 0 : CITY_MS;
      if (!calm && s.elapsed < CITY_MS) return { index: s.index, elapsed: CITY_MS };
      const next = Math.floor((s.elapsed - lead) / SHOT_MS) + 1;
      return next < MOMENTS[s.index].shots.length
        ? { index: s.index, elapsed: lead + next * SHOT_MS }
        : { index: s.index + 1, elapsed: 0 };
    });
  }, [calm]);

  const close = useCallback(() => window.history.back(), []);

  // Full screen: lock the page behind, and let the phone's back button close it.
  useEffect(() => {
    const root = document.documentElement;
    const before = document.activeElement as HTMLElement | null;
    const restoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.history.pushState({ ...window.history.state, nandanaWeekend: true }, "");
    root.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onPop = () => setWeekendOpen(false);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.history.scrollRestoration = restoration;
      root.style.overflow = "";
      // Nothing keeps playing once the weekend is closed.
      weekendMusic().pause();
      stopSound.current();
      if (bookingAfterClose.current) {
        setTimeout(() => scrollToBooking("weekend_return"), 60);
      } else {
        before?.focus({ preventScroll: true });
      }
    };
  }, [setWeekendOpen, scrollToBooking]);

  useEffect(() => {
    if (calm || stopped || home) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setStep((s) => {
        if (s.index === LAST) return s;
        const next = s.elapsed + TICK_MS;
        return next >= CITY_MS + hereMs(s.index)
          ? { index: s.index + 1, elapsed: 0 }
          : { index: s.index, elapsed: next };
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [calm, stopped, home]);

  // Traffic while you are in the city; the estate's music once you arrive.
  useEffect(() => {
    const music = weekendMusic();
    if (!weekendSound) {
      music.pause();
      stopSound.current();
      return;
    }
    music.muted = inCity;
    if (music.paused) void music.play().catch(() => {});
    if (inCity) start("city");
    else stopSound.current();
  }, [weekendSound, inCity, start]);

  useEffect(() => {
    if (!home) {
      setDrained(false);
      return;
    }
    const timer = setTimeout(() => setDrained(true), calm ? 0 : 900);
    return () => clearTimeout(timer);
  }, [home, calm]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") forward();
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === " " && e.target === dialogRef.current) {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, forward, goTo, index]);

  const onPressEnd = (e: React.PointerEvent) => {
    const down = press.current;
    press.current = null;
    setHolding(false);
    if (!down) return;
    const dx = e.clientX - down.x;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? index + 1 : index - 1);
      return;
    }
    if (performance.now() - down.at > 300) return; // It was a hold, to pause.
    if (e.clientX < window.innerWidth * 0.3) goTo(index - 1);
    else forward();
  };

  const kept = moment?.keep ? sanctuaryPrefs.includes(moment.keep) : false;
  // The next hour is loaded ahead, so it is ready when the city screen clears.
  const near = [index - 1, index, index + 1].filter((i) => i >= 0 && i < LAST);

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="One weekend at NANDANA"
      tabIndex={-1}
      className="fixed inset-0 z-[180] h-[100dvh] select-none overflow-hidden bg-[#08140D] text-white outline-none"
    >
      {/* The pictures. On an upright phone they sit above the words. */}
      <div className="absolute inset-x-0 top-0 h-[60%] overflow-hidden landscape:h-full">
        {near.flatMap((i) =>
          MOMENTS[i].shots.map((shot, s) => {
            const on = i === index && s === shotIndex;
            return (
              <div
                key={`${i}-${shot.k}`}
                className={`absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}
              >
                <Photo k={shot.k} alt={on ? shot.alt : ""} eager className={on && !calm && !inCity ? "nandana-zoom" : ""} />
                {on && wide && shot.video && !inCity && !calm && (
                  <video
                    key={shot.video}
                    ref={(v) => {
                      if (!v) return;
                      v.muted = true;
                      if (stopped) v.pause();
                      else if (!v.ended) void v.play().catch(() => {});
                    }}
                    src={`${CLIPS}/${shot.video}.mp4`}
                    muted
                    playsInline
                    autoPlay
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })
        )}
        {home && (
          <Photo
            k={HOMEWARD.k}
            alt={HOMEWARD.alt}
            eager
            className={`transition-[filter] duration-[3200ms] motion-reduce:transition-none ${
              drained ? "brightness-50 grayscale" : ""
            }`}
          />
        )}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,20,13,0.6)_0%,rgba(8,20,13,0)_16%,rgba(8,20,13,0)_46%,#08140D_60%)] landscape:bg-[linear-gradient(0deg,rgba(8,20,13,0.92)_0%,rgba(8,20,13,0.55)_34%,rgba(8,20,13,0)_62%,rgba(8,20,13,0)_82%,rgba(8,20,13,0.6)_100%)] short:bg-[linear-gradient(90deg,rgba(8,20,13,0.9)_0%,rgba(8,20,13,0.65)_40%,rgba(8,20,13,0)_66%)]"
      />

      {/* The city: the same hour, without the colour. */}
      <div
        aria-hidden={!inCity}
        className={`absolute inset-0 transition-opacity duration-700 ${inCity ? "opacity-100" : "opacity-0"}`}
      >
        {moment && (
          <>
            <Photo k={moment.cityShot} alt="" eager className="brightness-[0.42] grayscale" />
            <div className="absolute inset-0 flex flex-col justify-center px-7 sm:px-16">
              <div className="mx-auto w-full max-w-[760px]">
                <p className="text-base text-white/75">
                  {moment.day}, {moment.time}, in the city
                </p>
                <p className="mt-4 text-[clamp(1.85rem,4.6vw,3.25rem)] font-light leading-[1.18] text-white [text-wrap:balance]">
                  {moment.city}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Tap right to go on, left to go back, hold to pause, or swipe. */}
      <div
        className="absolute inset-0 touch-none"
        onPointerDown={(e) => {
          press.current = { x: e.clientX, at: performance.now() };
          setHolding(true);
        }}
        onPointerUp={onPressEnd}
        onPointerCancel={() => {
          press.current = null;
          setHolding(false);
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 px-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-6">
        <div className="flex gap-1" aria-hidden="true">
          {Array.from({ length: LAST + 1 }, (_, i) => (
            <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
              <span
                className="block h-full bg-white"
                style={{
                  width: `${
                    i < index || (i === index && (home || calm))
                      ? 100
                      : i === index
                        ? Math.min(100, (elapsed / (CITY_MS + hereMs(i))) * 100)
                        : 0
                  }%`,
                }}
              />
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="pointer-events-auto flex gap-1" role="group" aria-label="Jump to a day">
            {DAYS.map((day) => {
              const on = (moment?.day ?? "Sunday") === day;
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={on}
                  aria-label={day}
                  onClick={() => goTo(MOMENTS.findIndex((m) => m.day === day))}
                  className={`h-9 rounded-full px-3 text-[13px] font-semibold ${
                    on ? "bg-white text-[#14231B]" : "bg-black/45 text-white"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              );
            })}
          </div>
          <div className="pointer-events-auto flex gap-2">
            <button
              type="button"
              aria-label={weekendSound ? "Turn sound off" : "Turn sound on"}
              aria-pressed={weekendSound}
              onClick={() => {
                if (!weekendSound) {
                  const music = weekendMusic();
                  void music.play().catch(() => {});
                  if (inCity) start("city");
                }
                setWeekendSound(!weekendSound);
              }}
              className={roundButton}
            >
              {weekendSound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
            {!calm && !home && (
              <button
                type="button"
                aria-label={paused ? "Play" : "Pause"}
                onClick={() => setPaused((p) => !p)}
                className={roundButton}
              >
                {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
              </button>
            )}
            <button type="button" aria-label="Close the weekend" onClick={close} className={roundButton}>
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {moment && (
        <div
          aria-live="polite"
          className={`pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-[max(20px,env(safe-area-inset-bottom))] transition-opacity duration-500 sm:px-16 lg:pb-12 short:pb-3 ${
            inCity ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="max-w-[520px] short:max-w-[55%]">
              <p className="flex items-baseline gap-3 tabular-nums">
                <span className="text-[clamp(2.25rem,5vw,4rem)] font-light leading-none tracking-[-0.03em] short:text-3xl">
                  {moment.time}
                </span>
                <span className="text-base text-white/75">{moment.day}</span>
              </p>
              <h3 className="mt-2 text-[clamp(1.3rem,2.4vw,2rem)] font-semibold leading-[1.15] [text-wrap:balance] short:mt-1 short:text-lg">
                {moment.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/90 short:text-[13px] short:leading-snug">
                {moment.copy}
              </p>
              {calm && <p className="mt-3 text-sm text-[#BEC4C1]">Same hour in the city: {moment.city}</p>}

              {/* The other pictures from this hour. */}
              <div className="mt-3 flex gap-2 short:hidden" role="group" aria-label="Pictures from this hour">
                {moment.shots.map((shot, s) => (
                  <button
                    key={shot.k}
                    type="button"
                    disabled={inCity}
                    aria-label={shot.alt}
                    aria-pressed={s === shotIndex}
                    onClick={() => {
                      setPaused(true);
                      setStep({ index, elapsed: (calm ? 0 : CITY_MS) + s * SHOT_MS });
                    }}
                    className={`relative h-12 w-16 overflow-hidden rounded-lg border-2 transition-opacity ${
                      inCity ? "" : "pointer-events-auto"
                    } ${s === shotIndex ? "border-white" : "border-transparent opacity-60"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${LIB}/${shot.k}-t.jpg`} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>

              <div className="mt-3 flex items-center gap-3 short:mt-2">
                {moment.keep && (
                  <button
                    type="button"
                    disabled={inCity}
                    aria-pressed={kept}
                    onClick={() => {
                      toggleLifestyleChip(moment.keep!);
                      nandanaTrack("InteractiveIntent", { action: "weekend_keep", moment: moment.keep });
                    }}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold ${
                      inCity ? "" : "pointer-events-auto"
                    } ${kept ? "border-white bg-white text-[#14231B]" : "border-white/45 text-white"}`}
                  >
                    {kept ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {kept ? "Added to my visit" : "Add to my visit"}
                  </button>
                )}
                <span className="ml-auto flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous hour"
                    disabled={index === 0}
                    onClick={() => goTo(index - 1)}
                    className={`pointer-events-auto disabled:opacity-35 ${roundButton}`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next hour"
                    onClick={() => goTo(index + 1)}
                    className={`pointer-events-auto ${roundButton}`}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {home && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08140D] via-[#08140D]/80 to-transparent px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-24 sm:px-16 lg:pb-14 short:pb-3 short:pt-4">
          <div className="mx-auto max-w-[1200px]">
            <h3 className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] [text-wrap:balance] short:text-2xl">
              Sunday, 6 pm. Time to head back.
            </h3>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-white/90 short:mt-2 short:text-[13px]">
              Tomorrow it is traffic, lifts and screens again. Or stay into Monday, work with the
              trees outside your window, and leave when you are ready. Estate care looks after the
              grounds from Monday to Friday.
            </p>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-white/70 short:hidden">
              Fifteen resort weekends a year at ₹20,000 each is ₹3 lakh gone every year, on places
              you never own.
            </p>
            <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 short:mt-3">
              <button
                type="button"
                onClick={() => {
                  bookingAfterClose.current = true;
                  close();
                }}
                className={`${btnPrimary} w-full sm:w-auto`}
              >
                Visit this Saturday
              </button>
              <button
                type="button"
                onClick={() => goTo(0)}
                className="min-h-[44px] text-sm font-semibold text-white/85 underline decoration-white/40 underline-offset-4"
              >
                Live the weekend again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
