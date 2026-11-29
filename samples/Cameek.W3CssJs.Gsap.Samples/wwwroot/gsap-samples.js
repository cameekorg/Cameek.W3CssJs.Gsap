gsap.registerPlugin(MotionPathPlugin);

window.gsapSamples = {
    playTween(track, box, ease) {
        const travel = Math.max(0, track.clientWidth - box.offsetWidth);
        const tween = gsap.fromTo(box, { x: 0, rotation: 0 }, {
            x: travel, rotation: 360, ease, duration: 1.3, overwrite: true
        });
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) tween.progress(1);
    },

    playTimeline(stage, interval) {
        const tiles = stage.querySelectorAll('[data-beat]');
        gsap.killTweensOf(tiles);
        gsap.set(tiles, { y: 0, scale: 1 });
        const timeline = gsap.timeline();
        tiles.forEach((tile, index) => {
            timeline.to(tile, { y: -32, scale: 1.12, ease: 'power2.out', duration: 0.5 },
                index * interval / 1000);
        });
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) timeline.progress(1);
    },

    scrubPath(path, arrow, percent) {
        const geometry = MotionPathPlugin.getRawPath(path);
        MotionPathPlugin.cacheRawPathMeasurements(geometry);
        const point = MotionPathPlugin.getPositionOnPath(geometry, percent / 100, true);
        gsap.set(arrow, { x: point.x, y: point.y, rotation: point.angle, svgOrigin: '0 0' });
    }
};
