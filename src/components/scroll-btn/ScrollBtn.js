import { useEffect, useState, memo } from 'react'
import { Button } from 'react-bootstrap'

import './scroll-btn.css'

/**
 * ScrollBtn component renders a scroll-to-top button.
 * The button becomes visible after scrolling past a certain threshold.
 *
 * @param {number} [threshold=100] - Scroll distance (in px) after which the button becomes visible.
 * @returns {JSX.Element} A scroll-to-top button.
 */
function ScrollBtn({ threshold = 100 }) {
    const [show, setShow] = useState(false)

    useEffect(() => {
        let ticking = false

        /**
         * Handles the scroll event and toggles button visibility based on scroll position.
         * @returns {void}
         */
        function handleScroll() {
            const posY = window.scrollY || document.documentElement.scrollTop || 0;
            setShow(posY > threshold)
        }

        /**
         * Throttled scroll callback to avoid excessive state updates.
         * @returns {void}
         */
        function scrollCb() {
            if (!ticking) {
                ticking = true
                requestAnimationFrame(() => {
                    handleScroll()
                    ticking = false
                })
            }
        }

        handleScroll();
        window.addEventListener('scroll', scrollCb, { passive: true })

        return () => {
            window.removeEventListener('scroll', scrollCb)
        }
    }, [threshold])

    function handleClick() {
        // Commented out because the project design doesn't require reduced-motion handling,
        // since all other UI elements use smooth transitions by default.
        /* const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        / if (reduce) window.scrollTo(0, 0); */
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <Button
            variant='outline-light'
            className={`scroll-btn ${show ? 'visible' : ''}`}
            aria-label='Scroll to top'
            data-testid='scroll-btn'
            onClick={handleClick}
        >
            &uarr;
        </Button>
    )
}

export default memo(ScrollBtn);
