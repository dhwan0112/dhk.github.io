import Mathlib

/-!
Checks for the trigonometric identity notes (12-40-02 basic identities, 12-40-03 addition formulas,
12-40-04 product and sum formulas). Angles are real numbers (radians). `sin`, `cos`, `tan`, `cot` are
Mathlib's real functions; `sec` and `csc` are defined here as the reciprocals used in the notes.
Where a note derives one identity from another, the proof here uses the same step.
-/

open Real

namespace TrigIdentityNotes

noncomputable def sec (θ : ℝ) : ℝ := 1 / cos θ
noncomputable def csc (θ : ℝ) : ℝ := 1 / sin θ

/-! ## 12-40-02 3.B Quotient identities -/

theorem tan_quotient (θ : ℝ) : tan θ = sin θ / cos θ := tan_eq_sin_div_cos θ
theorem cot_quotient (θ : ℝ) : cot θ = cos θ / sin θ := cot_eq_cos_div_sin θ

/-! ## 12-40-02 3.C Reciprocal identities -/

theorem csc_def (θ : ℝ) : csc θ = 1 / sin θ := rfl
theorem sec_def (θ : ℝ) : sec θ = 1 / cos θ := rfl
theorem sin_eq_one_div_csc (θ : ℝ) (h : sin θ ≠ 0) : sin θ = 1 / csc θ := by
  unfold csc; field_simp
theorem cos_eq_one_div_sec (θ : ℝ) (h : cos θ ≠ 0) : cos θ = 1 / sec θ := by
  unfold sec; field_simp
theorem tan_eq_one_div_cot (θ : ℝ) (hs : sin θ ≠ 0) (hc : cos θ ≠ 0) : tan θ = 1 / cot θ := by
  rw [tan_eq_sin_div_cos, cot_eq_cos_div_sin]; field_simp
theorem cot_eq_one_div_tan (θ : ℝ) (hs : sin θ ≠ 0) (hc : cos θ ≠ 0) : cot θ = 1 / tan θ := by
  rw [tan_eq_sin_div_cos, cot_eq_cos_div_sin]; field_simp

/-! ## 12-40-02 3.D Pythagorean identities -/

theorem pythagorean (θ : ℝ) : sin θ ^ 2 + cos θ ^ 2 = 1 := sin_sq_add_cos_sq θ
theorem sec_sq_sub_tan_sq (θ : ℝ) (hc : cos θ ≠ 0) : sec θ ^ 2 - tan θ ^ 2 = 1 := by
  have h := sin_sq_add_cos_sq θ
  rw [sec, tan_eq_sin_div_cos]
  field_simp
  linarith
theorem csc_sq_sub_cot_sq (θ : ℝ) (hs : sin θ ≠ 0) : csc θ ^ 2 - cot θ ^ 2 = 1 := by
  have h := sin_sq_add_cos_sq θ
  rw [csc, cot_eq_cos_div_sin]
  field_simp
  linarith

/-! ## 12-40-02 3.E Even and odd identities -/

theorem sin_odd (θ : ℝ) : sin (-θ) = -sin θ := sin_neg θ
theorem cos_even (θ : ℝ) : cos (-θ) = cos θ := cos_neg θ
theorem tan_odd (θ : ℝ) : tan (-θ) = -tan θ := by
  rw [tan_eq_sin_div_cos, sin_neg, cos_neg, neg_div, ← tan_eq_sin_div_cos]
theorem cot_odd (θ : ℝ) : cot (-θ) = -cot θ := by
  rw [cot_eq_cos_div_sin, sin_neg, cos_neg, div_neg, ← cot_eq_cos_div_sin]
theorem csc_odd (θ : ℝ) : csc (-θ) = -csc θ := by
  rw [csc, csc, sin_neg, div_neg]
theorem sec_even (θ : ℝ) : sec (-θ) = sec θ := by
  rw [sec, sec, cos_neg]

/-! ## 12-40-02 3.F Cofunction identities -/

theorem sin_cofunction (θ : ℝ) : sin (π / 2 - θ) = cos θ := sin_pi_div_two_sub θ
theorem cos_cofunction (θ : ℝ) : cos (π / 2 - θ) = sin θ := cos_pi_div_two_sub θ
theorem tan_cofunction (θ : ℝ) : tan (π / 2 - θ) = cot θ := by
  rw [tan_eq_sin_div_cos, cot_eq_cos_div_sin, sin_pi_div_two_sub, cos_pi_div_two_sub]
theorem cot_cofunction (θ : ℝ) : cot (π / 2 - θ) = tan θ := by
  rw [tan_eq_sin_div_cos, cot_eq_cos_div_sin, sin_pi_div_two_sub, cos_pi_div_two_sub]
theorem csc_cofunction (θ : ℝ) : csc (π / 2 - θ) = sec θ := by
  rw [csc, sec, sin_pi_div_two_sub]
theorem sec_cofunction (θ : ℝ) : sec (π / 2 - θ) = csc θ := by
  rw [csc, sec, cos_pi_div_two_sub]

/-! ## 12-40-03 3.A The cosine of a difference from two equal chords -/

/-- Step 1: squared chord between the points at angles `θ` and `φ`. -/
theorem chord_sq (θ φ : ℝ) :
    (cos θ - cos φ) ^ 2 + (sin θ - sin φ) ^ 2 = 2 - 2 * (cos θ * cos φ + sin θ * sin φ) := by
  linear_combination sin_sq_add_cos_sq θ + sin_sq_add_cos_sq φ

/-- Step 2: squared chord between the point at angle `α` and `(1, 0)`. -/
theorem chord_sq_from_one (α : ℝ) : (cos α - 1) ^ 2 + (sin α - 0) ^ 2 = 2 - 2 * cos α := by
  linear_combination sin_sq_add_cos_sq α

/-- Steps 3 and 4: if the two chords have the same length, the difference formula follows. -/
theorem cos_sub_of_equal_chords (θ φ : ℝ)
    (h : (cos θ - cos φ) ^ 2 + (sin θ - sin φ) ^ 2
      = (cos (θ - φ) - 1) ^ 2 + (sin (θ - φ) - 0) ^ 2) :
    cos (θ - φ) = cos θ * cos φ + sin θ * sin φ := by
  rw [chord_sq, chord_sq_from_one] at h
  linarith

/-- A rotation about the origin keeps the squared distance between two points. -/
theorem rotation_keeps_distance (x₁ y₁ x₂ y₂ φ : ℝ) :
    ((x₁ * cos φ + y₁ * sin φ) - (x₂ * cos φ + y₂ * sin φ)) ^ 2
      + ((-x₁ * sin φ + y₁ * cos φ) - (-x₂ * sin φ + y₂ * cos φ)) ^ 2
      = (x₁ - x₂) ^ 2 + (y₁ - y₂) ^ 2 := by
  linear_combination ((x₁ - x₂) ^ 2 + (y₁ - y₂) ^ 2) * sin_sq_add_cos_sq φ

/-! ## 12-40-03 3.B The six sum and difference identities -/

theorem cos_difference (θ φ : ℝ) : cos (θ - φ) = cos θ * cos φ + sin θ * sin φ := cos_sub θ φ

/-- `φ → -φ` in the difference formula, then the even and odd identities. -/
theorem cos_sum (θ φ : ℝ) : cos (θ + φ) = cos θ * cos φ - sin θ * sin φ := by
  have h := cos_difference θ (-φ)
  rw [sub_neg_eq_add, cos_neg, sin_neg] at h
  linarith

/-- Cofunction identity, then the difference formula for `(π/2 - θ) - φ`. -/
theorem sin_sum (θ φ : ℝ) : sin (θ + φ) = sin θ * cos φ + cos θ * sin φ := by
  have h := cos_difference (π / 2 - θ) φ
  rw [cos_pi_div_two_sub, sin_pi_div_two_sub] at h
  have e : π / 2 - θ - φ = π / 2 - (θ + φ) := by ring
  rw [e, cos_pi_div_two_sub] at h
  exact h

theorem sin_difference (θ φ : ℝ) : sin (θ - φ) = sin θ * cos φ - cos θ * sin φ := by
  have h := sin_sum θ (-φ)
  rw [← sub_eq_add_neg, cos_neg, sin_neg] at h
  linarith

theorem tan_sum (θ φ : ℝ) (hθ : cos θ ≠ 0) (hφ : cos φ ≠ 0) (h : cos (θ + φ) ≠ 0) :
    tan (θ + φ) = (tan θ + tan φ) / (1 - tan θ * tan φ) := by
  have h' : cos θ * cos φ - sin θ * sin φ ≠ 0 := by rw [← cos_sum]; exact h
  rw [tan_eq_sin_div_cos, tan_eq_sin_div_cos θ, tan_eq_sin_div_cos φ, sin_sum, cos_sum]
  field_simp

theorem tan_difference (θ φ : ℝ) (hθ : cos θ ≠ 0) (hφ : cos φ ≠ 0) (h : cos (θ - φ) ≠ 0) :
    tan (θ - φ) = (tan θ - tan φ) / (1 + tan θ * tan φ) := by
  have hφ' : cos (-φ) ≠ 0 := by rw [cos_neg]; exact hφ
  have h' : cos (θ + -φ) ≠ 0 := by rw [← sub_eq_add_neg]; exact h
  have key := tan_sum θ (-φ) hθ hφ' h'
  rw [← sub_eq_add_neg, tan_odd] at key
  rw [key]
  ring

/-- The denominator of the tangent formula vanishes exactly when `cos (θ + φ)` does. -/
theorem tan_sum_denominator (θ φ : ℝ) (hθ : cos θ ≠ 0) (hφ : cos φ ≠ 0) :
    1 - tan θ * tan φ = cos (θ + φ) / (cos θ * cos φ) := by
  rw [tan_eq_sin_div_cos, tan_eq_sin_div_cos, cos_sum]
  field_simp

/-! ## 12-40-03 3.D Double-angle identities -/

theorem sin_double (θ : ℝ) : sin (2 * θ) = 2 * sin θ * cos θ := by
  rw [two_mul, sin_sum]; ring
theorem cos_double (θ : ℝ) : cos (2 * θ) = cos θ ^ 2 - sin θ ^ 2 := by
  rw [two_mul, cos_sum]; ring
theorem cos_double_cos (θ : ℝ) : cos (2 * θ) = 2 * cos θ ^ 2 - 1 := by
  rw [cos_double]; linarith [sin_sq_add_cos_sq θ]
theorem cos_double_sin (θ : ℝ) : cos (2 * θ) = 1 - 2 * sin θ ^ 2 := by
  rw [cos_double]; linarith [sin_sq_add_cos_sq θ]
theorem tan_double (θ : ℝ) (hc : cos θ ≠ 0) (h2 : cos (2 * θ) ≠ 0) :
    tan (2 * θ) = 2 * tan θ / (1 - tan θ ^ 2) := by
  have h2' : cos (θ + θ) ≠ 0 := by rw [← two_mul]; exact h2
  rw [two_mul, tan_sum θ θ hc hc h2']
  ring
/-- Area of the isosceles triangle with legs 1 and apex angle `2θ`, computed two ways. -/
theorem isosceles_area (θ : ℝ) : 1 / 2 * (2 * sin θ) * cos θ = 1 / 2 * sin (2 * θ) := by
  rw [sin_double]; ring

/-! ## 12-40-03 3.E Half-angle (power-reducing) identities -/

theorem sin_sq_half (θ : ℝ) : sin θ ^ 2 = (1 - cos (2 * θ)) / 2 := by
  rw [cos_double_sin]; ring
theorem cos_sq_half (θ : ℝ) : cos θ ^ 2 = (1 + cos (2 * θ)) / 2 := by
  rw [cos_double_cos]; ring
theorem tan_sq_half (θ : ℝ) (hc : cos θ ≠ 0) :
    tan θ ^ 2 = (1 - cos (2 * θ)) / (1 + cos (2 * θ)) := by
  have h1 : 1 - cos (2 * θ) = 2 * sin θ ^ 2 := by rw [cos_double_sin]; ring
  have h2 : 1 + cos (2 * θ) = 2 * cos θ ^ 2 := by rw [cos_double_cos]; ring
  rw [h1, h2, tan_eq_sin_div_cos]
  field_simp
/-- The condition `cos θ ≠ 0` is the same as `cos 2θ ≠ -1`. -/
theorem cos_ne_zero_iff (θ : ℝ) : cos θ ≠ 0 ↔ cos (2 * θ) ≠ -1 := by
  rw [cos_double_cos]
  constructor
  · intro h h'
    have : cos θ ^ 2 = 0 := by linarith
    exact h ((pow_eq_zero_iff two_ne_zero).mp this)
  · intro h h'
    apply h
    rw [h']; norm_num
/-- Root form: the size of `sin (u/2)`; the sign comes from the quadrant of `u/2`. -/
theorem abs_sin_half_angle (u : ℝ) : |sin (u / 2)| = √((1 - cos u) / 2) := by
  have h := sin_sq_half (u / 2)
  rw [show 2 * (u / 2) = u by ring] at h
  rw [← h, sqrt_sq_eq_abs]
theorem abs_cos_half_angle (u : ℝ) : |cos (u / 2)| = √((1 + cos u) / 2) := by
  have h := cos_sq_half (u / 2)
  rw [show 2 * (u / 2) = u by ring] at h
  rw [← h, sqrt_sq_eq_abs]
/-- Inscribed-angle figure: `tan θ = sin 2θ / (1 + cos 2θ)`. -/
theorem tan_inscribed (θ : ℝ) (hc : cos θ ≠ 0) : tan θ = sin (2 * θ) / (1 + cos (2 * θ)) := by
  have h2 : 1 + cos (2 * θ) = 2 * cos θ ^ 2 := by rw [cos_double_cos]; ring
  rw [h2, sin_double, tan_eq_sin_div_cos]
  field_simp
/-- 4.B: the value used as a numerical check, `sin 15° = √(2 - √3) / 2`. -/
theorem sin_fifteen : sin (π / 12) = √(2 - √3) / 2 := by
  have hpos : 0 ≤ sin (π / 12) := by
    apply sin_nonneg_of_nonneg_of_le_pi <;> linarith [pi_pos]
  have h := abs_sin_half_angle (π / 6)
  rw [show π / 6 / 2 = π / 12 by ring, abs_of_nonneg hpos, cos_pi_div_six] at h
  rw [h, show (1 - √3 / 2) / 2 = (2 - √3) / 2 ^ 2 by ring,
    sqrt_div' _ (by positivity), sqrt_sq (by norm_num)]

/-! ## 12-40-04 3.A Product to sum -/

theorem sin_mul_sin (θ φ : ℝ) : sin θ * sin φ = (cos (θ - φ) - cos (θ + φ)) / 2 := by
  rw [cos_difference, cos_sum]; ring
theorem cos_mul_cos (θ φ : ℝ) : cos θ * cos φ = (cos (θ - φ) + cos (θ + φ)) / 2 := by
  rw [cos_difference, cos_sum]; ring
theorem sin_mul_cos (θ φ : ℝ) : sin θ * cos φ = (sin (θ + φ) + sin (θ - φ)) / 2 := by
  rw [sin_sum, sin_difference]; ring
theorem cos_mul_sin (θ φ : ℝ) : cos θ * sin φ = (sin (θ + φ) - sin (θ - φ)) / 2 := by
  rw [sin_sum, sin_difference]; ring

/-! ## 12-40-04 3.B Sum to product, by `u = (θ + φ)/2`, `v = (θ - φ)/2` -/

theorem half_sum_add (θ φ : ℝ) : (θ + φ) / 2 + (θ - φ) / 2 = θ := by ring
theorem half_sum_sub (θ φ : ℝ) : (θ + φ) / 2 - (θ - φ) / 2 = φ := by ring

theorem sin_add_sin (θ φ : ℝ) :
    sin θ + sin φ = 2 * sin ((θ + φ) / 2) * cos ((θ - φ) / 2) := by
  have h := sin_mul_cos ((θ + φ) / 2) ((θ - φ) / 2)
  rw [half_sum_add, half_sum_sub] at h
  linarith
theorem sin_sub_sin (θ φ : ℝ) :
    sin θ - sin φ = 2 * cos ((θ + φ) / 2) * sin ((θ - φ) / 2) := by
  have h := cos_mul_sin ((θ + φ) / 2) ((θ - φ) / 2)
  rw [half_sum_add, half_sum_sub] at h
  linarith
theorem cos_add_cos (θ φ : ℝ) :
    cos θ + cos φ = 2 * cos ((θ + φ) / 2) * cos ((θ - φ) / 2) := by
  have h := cos_mul_cos ((θ + φ) / 2) ((θ - φ) / 2)
  rw [half_sum_add, half_sum_sub] at h
  linarith
theorem cos_sub_cos (θ φ : ℝ) :
    cos θ - cos φ = -2 * sin ((θ + φ) / 2) * sin ((θ - φ) / 2) := by
  have h := sin_mul_sin ((θ + φ) / 2) ((θ - φ) / 2)
  rw [half_sum_add, half_sum_sub] at h
  linarith

/-- Quarter turn used for the difference diagonal of the rhombus. -/
theorem cos_quarter_turn (x : ℝ) : cos (x + π / 2) = -sin x := by
  rw [cos_sum, cos_pi_div_two, sin_pi_div_two]; ring
theorem sin_quarter_turn (x : ℝ) : sin (x + π / 2) = cos x := by
  rw [sin_sum, cos_pi_div_two, sin_pi_div_two]; ring

end TrigIdentityNotes
