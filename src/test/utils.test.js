import { describe, expect, it } from "vitest";
import { formatComments, formatPoints, formatRelativeTime } from "../utils/format";

describe("formatRelativeTime", () => {
  it("gère minutes, heures et jours avec le bon pluriel", () => {
    expect(formatRelativeTime(0.5)).toBe("il y a 30 minutes");
    expect(formatRelativeTime(1)).toBe("il y a 1 heure");
    expect(formatRelativeTime(2)).toBe("il y a 2 heures");
    expect(formatRelativeTime(48)).toBe("il y a 2 jours");
  });
});

describe("formatPoints / formatComments", () => {
  it("abrège les milliers à la française", () => {
    expect(formatPoints(850)).toBe("850");
    expect(formatPoints(1200)).toBe("1,2K");
    expect(formatPoints(2100)).toBe("2,1K");
  });
  it("accorde « commentaire(s) »", () => {
    expect(formatComments(1)).toBe("1 commentaire");
    expect(formatComments(342)).toBe("342 commentaires");
  });
});
