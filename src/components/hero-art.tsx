"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import orbitStill from "../../assets/orbit-still.webp";

const OrbitScene = dynamic(() => import("./orbit-scene"), { ssr: false });

function supportsWebGL() {
  const context = document.createElement("canvas").getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroArt() {
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const revealScene = useCallback(() => setLive(true), []);
  const showStill = useCallback(() => setLive(false), []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const supported = !preference.matches && supportsWebGL();
      setEnabled(supported);
      if (!supported) setLive(false);
    };
    const timer = window.setTimeout(update, 180);
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (stage.current) observer.observe(stage.current);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="hero-art" ref={stage} data-live={live} onPointerMove={(event) => {
      if (event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      pointer.current.x = (event.clientX - rect.left) / rect.width * 2 - 1;
      pointer.current.y = (event.clientY - rect.top) / rect.height * 2 - 1;
    }} onPointerLeave={() => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    }}>
      <div className="orbit-stage" aria-hidden="true">
        <Image className="orbit-still" src={orbitStill} alt="" sizes="(max-width: 680px) 90vw, (max-width: 1400px) 52vw, 700px" loading="eager" />
        {enabled && (
          <div className="orbit-canvas">
            <SceneBoundary onError={showStill}>
              <OrbitScene pointer={pointer} running={visible && !paused} onReady={revealScene} />
            </SceneBoundary>
          </div>
        )}
      </div>
      <div className="art-corner art-corner-top" aria-hidden="true" />
      <div className="art-corner art-corner-bottom" aria-hidden="true" />
      {live && (
        <button className="motion-toggle" type="button" onClick={() => setPaused((current) => !current)}>
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          {paused ? "Play motion" : "Pause motion"}
        </button>
      )}
    </div>
  );
}
