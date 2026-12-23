import Mathlib

/-!
Formal checks for NOTE 36-20-01 (d-d transitions).
Section and equation numbers refer to the note.
-/

open Real

namespace DDTransitionNotes

/-- 2.A.6 and 3.B: the integral of an odd function over an interval symmetric about 0 vanishes. -/
theorem odd_integral_zero (f : ℝ → ℝ) (a : ℝ) (h : ∀ x, f (-x) = -f x) :
    ∫ x in (-a)..a, f x = 0 := by
  have h1 : ∫ x in (-a)..a, f (-x) = ∫ x in (-a)..a, f x := by
    simp
  have h2 : ∫ x in (-a)..a, f (-x) = -∫ x in (-a)..a, f x := by
    simp only [h]
    exact intervalIntegral.integral_neg
  linarith

/-- 3.B: with two even functions the integrand `g₁(x) · x · g₂(x)` is odd. -/
theorem integrand_odd (g₁ g₂ : ℝ → ℝ) (h₁ : ∀ x, g₁ (-x) = g₁ x) (h₂ : ∀ x, g₂ (-x) = g₂ x) (x : ℝ) :
    g₁ (-x) * (-x) * g₂ (-x) = -(g₁ x * x * g₂ x) := by
  rw [h₁, h₂]
  ring

/-- 3.B: so the transition moment between two even states vanishes. -/
theorem laporte_one_dimension (g₁ g₂ : ℝ → ℝ) (a : ℝ)
    (h₁ : ∀ x, g₁ (-x) = g₁ x) (h₂ : ∀ x, g₂ (-x) = g₂ x) :
    ∫ x in (-a)..a, g₁ x * x * g₂ x = 0 :=
  odd_integral_zero (fun x => g₁ x * x * g₂ x) a (fun x => integrand_odd g₁ g₂ h₁ h₂ x)

/-- 3.A: 20 300 cm⁻¹ is 492.6 nm. -/
theorem ti_wavelength : (492.6 : ℝ) < 10 ^ 7 / 20300 ∧ (10 : ℝ) ^ 7 / 20300 < 492.7 := by
  constructor <;> norm_num

/-- 3.C: concentration for absorbance 1 in a 1 cm cell with ε = 14 600, and the ratio to ε = 10. -/
theorem concentration_for_unit_absorbance :
    (6.8e-5 : ℝ) < 1 / 14600 ∧ (1 : ℝ) / 14600 < 6.9e-5 ∧ (0.1 : ℝ) * 14600 = 1460 := by
  refine ⟨?_, ?_, ?_⟩ <;> norm_num

/-- 3.C, eq. (3): oscillator strengths of the two model bands (Gaussian area 1.0645 ε Δν). -/
theorem oscillator_strengths :
    (1.3e-4 : ℝ) < 4.32e-9 * (1.0645 * 10 * 3000) ∧ (4.32e-9 : ℝ) * (1.0645 * 10 * 3000) < 1.4e-4 ∧
    (0.26 : ℝ) < 4.32e-9 * (1.0645 * 14600 * 4000) ∧ (4.32e-9 : ℝ) * (1.0645 * 14600 * 4000) < 0.27 := by
  refine ⟨?_, ?_, ?_, ?_⟩ <;> norm_num

/-- 3.C: a mixing coefficient of 0.1 gives 1 % of the allowed intensity. -/
theorem mixing_intensity : (0.1 : ℝ) ^ 2 = 0.01 := by norm_num

/-- 3.D: microstates of d² and the sizes of its five terms ³F, ³P, ¹G, ¹D, ¹S. -/
theorem d2_microstates : Nat.choose 10 2 = 45 ∧ 3 * 7 + 3 * 3 + 9 + 5 + 1 = 45 := by
  constructor <;> decide

/-- 3.D: microstates of d¹ to d⁵. -/
theorem microstate_counts :
    Nat.choose 10 1 = 10 ∧ Nat.choose 10 2 = 45 ∧ Nat.choose 10 3 = 120 ∧
    Nat.choose 10 4 = 210 ∧ Nat.choose 10 5 = 252 := by
  refine ⟨?_, ?_, ?_, ?_, ?_⟩ <;> decide

/-- 3.D: dⁿ and d¹⁰⁻ⁿ have the same number of microstates. -/
theorem hole_symmetry (n : ℕ) (h : n ≤ 10) : Nat.choose 10 n = Nat.choose 10 (10 - n) :=
  (Nat.choose_symm h).symm

/-- 3.E: the F term keeps its centre of gravity. -/
theorem f_term_barycentre (Dq : ℝ) : 1 * (-12 * Dq) + 3 * (-2 * Dq) + 3 * (6 * Dq) = 0 := by ring

/-- 3.E, eq. (6): trace and determinant of the 2×2 matrix of the two T₁g levels. -/
theorem t1_trace_det (B Δ : ℝ) :
    1.8 * Δ + (15 * B + 1.2 * Δ) = 15 * B + 3 * Δ ∧
    1.8 * Δ * (15 * B + 1.2 * Δ) - 0.4 * Δ * (0.4 * Δ) = 27 * B * Δ + 2 * Δ ^ 2 := by
  constructor <;> ring

/-- 3.E, eq. (5): the two roots have the sum and the product of eq. (6). -/
theorem band_roots (B Δ : ℝ) :
    let s := (15 * B - 0.6 * Δ) ^ 2 + 0.64 * Δ ^ 2
    ((15 * B + 3 * Δ) / 2 - √s / 2) + ((15 * B + 3 * Δ) / 2 + √s / 2) = 15 * B + 3 * Δ ∧
    ((15 * B + 3 * Δ) / 2 - √s / 2) * ((15 * B + 3 * Δ) / 2 + √s / 2) = 27 * B * Δ + 2 * Δ ^ 2 := by
  intro s
  have hs : 0 ≤ s := by positivity
  have h := Real.sq_sqrt hs
  constructor
  · ring
  · have e : ((15 * B + 3 * Δ) / 2 - √s / 2) * ((15 * B + 3 * Δ) / 2 + √s / 2)
        = ((15 * B + 3 * Δ) ^ 2 - (√s) ^ 2) / 4 := by ring
    rw [e, h]
    simp only [s]
    ring

/-- 3.E: without mixing the two T₁g lines would meet at Δ = 25 B. -/
theorem unmixed_crossing (B Δ : ℝ) (h : 1.8 * Δ = 15 * B + 1.2 * Δ) : Δ = 25 * B := by linarith

/-- 3.F, eq. (7): B of [Ni(H₂O)₆]²⁺ from the bands 8500, 13 800, 25 300 cm⁻¹. -/
theorem nickel_B :
    ((13800 : ℝ) + 25300 - 3 * 8500) / 15 = 2720 / 3 ∧ (906 : ℝ) < 2720 / 3 ∧ (2720 : ℝ) / 3 < 907 := by
  refine ⟨?_, ?_, ?_⟩ <;> norm_num

/-- 3.F: with Δ = 8500 and B = 2720/3 the sum and product of eq. (6). -/
theorem nickel_sum_product :
    15 * ((2720 : ℝ) / 3) + 3 * 8500 = 39100 ∧
    27 * ((2720 : ℝ) / 3) * 8500 + 2 * 8500 ^ 2 = 352580000 := by
  constructor <;> norm_num

/-- 3.F: the second band lies between 14 107 and 14 108 cm⁻¹, the third between 24 992 and 24 993. -/
theorem nickel_back_calculated :
    (0 : ℝ) < 14107 ^ 2 - 39100 * 14107 + 352580000 ∧ (14108 : ℝ) ^ 2 - 39100 * 14108 + 352580000 < 0 ∧
    (24992 : ℝ) ^ 2 - 39100 * 24992 + 352580000 < 0 ∧ (0 : ℝ) < 24993 ^ 2 - 39100 * 24993 + 352580000 := by
  refine ⟨?_, ?_, ?_, ?_⟩ <;> norm_num

end DDTransitionNotes
