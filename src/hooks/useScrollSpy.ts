import { useCallback, useEffect, useRef, useState } from 'react';
import { scroller } from 'react-scroll';
import useEventListener from './useEventListener';

// A section becomes active once its top passes this line: the fixed
// navbar (70px) plus a third of the viewport.
const getActivationLine = () => 70 + window.innerHeight / 3;

const getActiveSection = (sections: string[]) => {
    const { scrollY, innerHeight } = window;
    const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    // The last section (the footer) is too short to ever reach the
    // activation line, so treat the bottom of the page as that section.
    if (atBottom) return sections[sections.length - 1];

    let active = sections[0];
    for (const name of sections) {
        // react-scroll's Element doesn't render its `name` to the DOM,
        // so look the section up in react-scroll's own registry.
        const element: HTMLElement | undefined = scroller.get(name);
        if (
            element &&
            element.getBoundingClientRect().top <= getActivationLine()
        ) {
            active = name;
        }
    }
    return active;
};

/**
 * Tracks which section (a react-scroll Element, identified by its `name`)
 * the user is currently viewing.
 * `selectSection` sets the active section directly and ignores scroll
 * events for `pauseMs`, so an animated scroll triggered by a click
 * doesn't highlight every section it passes.
 */
const useScrollSpy = (sections: string[]) => {
    const [activeSection, setActiveSection] = useState(sections[0]);
    const pausedUntil = useRef(0);

    const update = useCallback(() => {
        if (Date.now() < pausedUntil.current) return;
        setActiveSection(getActiveSection(sections));
    }, [sections]);

    useEffect(() => {
        update();
    }, [update]);

    useEventListener('scroll', update);

    const selectSection = useCallback((name: string, pauseMs: number) => {
        pausedUntil.current = Date.now() + pauseMs;
        setActiveSection(name);
    }, []);

    return { activeSection, selectSection };
};

export default useScrollSpy;
