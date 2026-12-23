import Mathlib

/-!
Formal checks for NOTE 36-20-02 (charge-transfer transitions).
Section and equation numbers refer to the note.
-/

open Real

namespace ChargeTransferNotes

/-- 3.C: a full electron moved over 2 Å is a dipole of 9.6 D (1 e Å = 4.803 D). -/
theorem dipole_two_angstrom : (9.6 : ℝ) < 2 * 4.803 ∧ (2 : ℝ) * 4.803 < 9.61 := by
  constructor <;> norm_num

/-- 3.D: the two LMCT bands of [IrBr₆]²⁻ at 600 nm and 270 nm are 20 370 cm⁻¹ apart. -/
theorem iridium_band_gap :
    (20370 : ℝ) < 10 ^ 7 / 270 - 10 ^ 7 / 600 ∧ (10 : ℝ) ^ 7 / 270 - 10 ^ 7 / 600 < 20371 := by
  constructor <;> norm_num

/-- 3.D: Jørgensen's relation, 30 000 cm⁻¹ per unit of optical electronegativity:
Cl → Br lowers the band by 6000 cm⁻¹ and Br → I by 9000 cm⁻¹. -/
theorem optical_electronegativity_shifts :
    (30000 : ℝ) * (3.0 - 2.8) = 6000 ∧ (30000 : ℝ) * (2.8 - 2.5) = 9000 := by
  constructor <;> norm_num

/-- 3.E: 525 nm is 19 048 cm⁻¹, and the computed 22 647 cm⁻¹ is 3599 cm⁻¹ (0.45 eV) above it. -/
theorem permanganate_numbers :
    (19047 : ℝ) < 10 ^ 7 / 525 ∧ (10 : ℝ) ^ 7 / 525 < 19048 ∧
    (0.44 : ℝ) < (22647 - 19048) / 8065.544 ∧ ((22647 : ℝ) - 19048) / 8065.544 < 0.45 := by
  refine ⟨?_, ?_, ?_, ?_⟩ <;> norm_num

/-- 3.F: photon energies of [Ru(bpy)₃]²⁺ (hc = 1239.84 eV nm) and the redox gap. -/
theorem ruthenium_numbers :
    (2.74 : ℝ) < 1239.84 / 452 ∧ (1239.84 : ℝ) / 452 < 2.75 ∧
    (1.99 : ℝ) < 1239.84 / 620 ∧ (1239.84 : ℝ) / 620 < 2.01 ∧
    (1.29 : ℝ) - (-1.33) = 2.62 ∧
    (0.12 : ℝ) < 1239.84 / 452 - 2.62 ∧ (1239.84 : ℝ) / 452 - 2.62 < 0.13 := by
  refine ⟨?_, ?_, ?_, ?_, ?_, ?_, ?_⟩ <;> norm_num

/-- 3.G: 680 nm is 14 706 cm⁻¹ and 1570 nm is 6369 cm⁻¹. -/
theorem ivct_wavenumbers :
    (14705 : ℝ) < 10 ^ 7 / 680 ∧ (10 : ℝ) ^ 7 / 680 < 14706 ∧
    (6369 : ℝ) < 10 ^ 7 / 1570 ∧ (10 : ℝ) ^ 7 / 1570 < 6370 := by
  refine ⟨?_, ?_, ?_, ?_⟩ <;> norm_num

/-- 3.G, eq. (2): without coupling the vertical gap at the left minimum is λ
and the two parabolas cross at x = 1/2 at the height λ/4. -/
theorem uncoupled_parabolas (lam : ℝ) :
    lam * (0 - 1) ^ 2 - lam * 0 ^ 2 = lam ∧
    lam * ((1 : ℝ) / 2) ^ 2 = lam * ((1 : ℝ) / 2 - 1) ^ 2 ∧ lam * ((1 : ℝ) / 2) ^ 2 = lam / 4 := by
  refine ⟨?_, ?_, ?_⟩ <;> ring

/-- 3.G: the difference of the two parabolas is linear in x. -/
theorem parabola_difference (lam x : ℝ) : lam * x ^ 2 - lam * (x - 1) ^ 2 = lam * (2 * x - 1) := by ring

/-- 3.G, eq. (4): at a point with x(1 − x) = H²/λ² the squared gap λ²(2x − 1)² + 4H² equals λ². -/
theorem gap_at_minimum (lam H x : ℝ) (hl : lam ≠ 0) (hx : x * (1 - x) = H ^ 2 / lam ^ 2) :
    lam ^ 2 * (2 * x - 1) ^ 2 + 4 * H ^ 2 = lam ^ 2 := by
  have h : H ^ 2 = lam ^ 2 * (x * (1 - x)) := by
    rw [hx]; field_simp
  rw [h]; ring

/-- 3.G: at the same point the mean of the two parabolas is λ/2 − H²/λ, so the lower surface is at −H²/λ. -/
theorem lower_surface_at_minimum (lam H x : ℝ) (hl : lam ≠ 0) (hx : x * (1 - x) = H ^ 2 / lam ^ 2) :
    (lam * x ^ 2 + lam * (x - 1) ^ 2) / 2 - lam / 2 = -(H ^ 2 / lam) := by
  have h : H ^ 2 / lam = lam * (x * (1 - x)) := by
    rw [hx]; field_simp
  rw [h]; ring

/-- 3.G: the gap at x = 1/2 is 2H. -/
theorem gap_at_centre (lam H : ℝ) (hH : 0 ≤ H) :
    √((lam * (2 * ((1 : ℝ) / 2) - 1)) ^ 2 + 4 * H ^ 2) = 2 * H := by
  have e : (lam * (2 * ((1 : ℝ) / 2) - 1)) ^ 2 + 4 * H ^ 2 = (2 * H) ^ 2 := by ring
  rw [e]
  exact Real.sqrt_sq (by linarith)

/-- 3.G, eq. (5): barrier (λ/4 − H) − (−H²/λ) = (λ − 2H)²/(4λ). -/
theorem barrier_formula (lam H : ℝ) (hl : lam ≠ 0) :
    (lam / 4 - H) - (-(H ^ 2 / lam)) = (lam - 2 * H) ^ 2 / (4 * lam) := by
  field_simp
  ring

/-- 3.G: the barrier is 0 at 2H = λ and λ/4 at H = 0. -/
theorem barrier_limits (lam : ℝ) (hl : lam ≠ 0) :
    (lam - 2 * (lam / 2)) ^ 2 / (4 * lam) = 0 ∧ (lam - 2 * 0) ^ 2 / (4 * lam) = lam / 4 := by
  constructor
  · have h : lam - 2 * (lam / 2) = 0 := by ring
    rw [h]; simp
  · field_simp
    ring

/-- 3.G, eq. (6): variance (2λ)² · kT/(2λ) = 2λkT, and (8 ln 2) · 2λkT = 16 ln 2 · λkT. -/
theorem hush_variance (lam kT : ℝ) (hl : lam ≠ 0) :
    (2 * lam) ^ 2 * (kT / (2 * lam)) = 2 * lam * kT ∧
    8 * Real.log 2 * (2 * lam * kT) = 16 * Real.log 2 * lam * kT := by
  constructor
  · field_simp
  · ring

/-- 3.G: 16 ln 2 · kT at 298 K (kT = 207.12 cm⁻¹) is between 2296 and 2298 cm⁻¹. -/
theorem hush_constant :
    (2296 : ℝ) < 16 * Real.log 2 * 207.12 ∧ 16 * Real.log 2 * 207.12 < 2298 := by
  have h1 := Real.log_two_gt_d9
  have h2 := Real.log_two_lt_d9
  constructor <;> nlinarith

/-- 3.G: the predicted class II width for a band at 6369 cm⁻¹ is between 3824 and 3826 cm⁻¹. -/
theorem creutz_taube_width :
    (3824 : ℝ) ^ 2 < 2297 * 6369 ∧ (2297 : ℝ) * 6369 < 3826 ^ 2 := by
  constructor <;> norm_num

end ChargeTransferNotes
