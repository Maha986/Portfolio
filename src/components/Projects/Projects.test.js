import { fireEvent, render, screen } from "@testing-library/react";
import Projects from "./Projects";

test("demos load only when requested and leave playback controls focused", () => {
  const { container } = render(<Projects />);
  const previews = screen.getAllByRole("button", { name: /watch demo for/i });
  expect(previews).toHaveLength(10);
  expect(container.querySelector("video")).toBeNull();
  previews.forEach(button => {
    expect(button.querySelector("img").src).toMatch(/\.webp$/);
  });

  fireEvent.click(screen.getByRole("button", { name: /watch demo for inclusense/i }));
  expect(container.querySelectorAll("video")).toHaveLength(1);
  const player = screen.getByLabelText(/inclusense.*demo/i);
  expect(player).toHaveAttribute("src", "/demos/inclusense.mp4");
  expect(player).toHaveAttribute("controls");
  expect(player).toHaveFocus();
});
