import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";

import ScrollBtn from "./ScrollBtn";

describe("ScrollBtn test", () => {
    beforeEach(() => {
        window.scrollTo = jest.fn();
        window.requestAnimationFrame = (cb) => { cb(); return 1; };
    })

    test("renders scroll-up button", () => {
        render(<ScrollBtn />);
        const btn = screen.getByTestId("scroll-btn");
        expect(btn).toBeInTheDocument();
    });

    test("button becomes visible after scrolling down and triggers scrollTo on click", () => {
        render(<ScrollBtn threshold={100} />);
        const btn = screen.getByTestId("scroll-btn");

        window.scrollY = 150;
        document.documentElement.scrollTop = 150;
        fireEvent.scroll(window);

        expect(btn).toHaveClass("visible");

        fireEvent.click(btn);

        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
        expect(window.scrollTo).toHaveBeenCalledTimes(1);
    });
});
