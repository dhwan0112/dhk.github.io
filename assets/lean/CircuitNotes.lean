import Mathlib

/-!
Checks for the direct-current circuit notes (41-05-01 Ohm, 41-05-02 series and parallel, 41-05-03 Kirchhoff).
Each statement is the algebra used in the notes, over the real numbers.
-/

namespace CircuitNotes

/-- 41-05-01 3.B: Drude steady state. If the drag `m v / τ` balances the force `e E`,
the current density `n e v` equals `(n e² τ / m) E`. -/
theorem drude_conductivity (n e m τ E v : ℝ) (hm : m ≠ 0) (hτ : τ ≠ 0)
    (h : m * v / τ = e * E) : n * e * v = (n * e ^ 2 * τ / m) * E := by
  have hv : v = e * E * τ / m := by
    field_simp at h ⊢
    linarith
  rw [hv]
  field_simp

/-- 41-05-01 3.D: the three forms of the dissipated power agree when `V = I R`. -/
theorem power_forms (V I R : ℝ) (hR : R ≠ 0) (h : V = I * R) :
    I * V = I ^ 2 * R ∧ I * V = V ^ 2 / R := by
  subst h
  constructor
  · ring
  · field_simp

/-- 41-05-01 3.E: power delivered to a load `R` by a source with emf `ε` and internal resistance `r`
never exceeds `ε² / (4 r)`. -/
theorem max_power_bound (ε R r : ℝ) (hR : 0 < R) (hr : 0 < r) :
    ε ^ 2 * R / (R + r) ^ 2 ≤ ε ^ 2 / (4 * r) := by
  have h1 : 0 < (R + r) ^ 2 := by positivity
  have h2 : 0 < 4 * r := by positivity
  rw [div_le_div_iff₀ h1 h2]
  nlinarith [sq_nonneg (R - r), sq_nonneg ε, mul_nonneg (sq_nonneg ε) (sq_nonneg (R - r))]

/-- 41-05-01 3.E: the bound is reached at `R = r`. -/
theorem max_power_at_match (ε r : ℝ) (hr : 0 < r) :
    ε ^ 2 * r / (r + r) ^ 2 = ε ^ 2 / (4 * r) := by
  field_simp
  ring

/-- 41-05-02 3.A: two resistors carrying the same current act as `R₁ + R₂`. -/
theorem series_equiv (V V₁ V₂ I R₁ R₂ : ℝ) (h1 : V₁ = I * R₁) (h2 : V₂ = I * R₂)
    (hV : V = V₁ + V₂) : V = I * (R₁ + R₂) := by
  rw [hV, h1, h2]; ring

/-- 41-05-02 3.A: voltage divider. -/
theorem voltage_divider (V I R₁ R₂ : ℝ) (h : R₁ + R₂ ≠ 0) (hV : V = I * (R₁ + R₂)) :
    I * R₂ = V * (R₂ / (R₁ + R₂)) := by
  rw [hV]; field_simp

/-- 41-05-02 3.B: two resistors under the same voltage act as `R₁ R₂ / (R₁ + R₂)`. -/
theorem parallel_equiv (V I I₁ I₂ R₁ R₂ : ℝ) (hR₁ : 0 < R₁) (hR₂ : 0 < R₂)
    (h1 : V = I₁ * R₁) (h2 : V = I₂ * R₂) (hI : I = I₁ + I₂) :
    V = I * (R₁ * R₂ / (R₁ + R₂)) := by
  have hs : R₁ + R₂ ≠ 0 := by positivity
  have e1 : I₁ = V / R₁ := by rw [h1]; field_simp
  have e2 : I₂ = V / R₂ := by rw [h2]; field_simp
  rw [hI, e1, e2]
  field_simp
  ring

/-- 41-05-02 3.B: current divider. The branch current is inversely proportional to its resistance. -/
theorem current_divider (V I I₁ I₂ R₁ R₂ : ℝ) (hR₁ : 0 < R₁) (hR₂ : 0 < R₂)
    (h1 : V = I₁ * R₁) (h2 : V = I₂ * R₂) (hI : I = I₁ + I₂) :
    I₁ = I * (R₂ / (R₁ + R₂)) := by
  have hs : R₁ + R₂ ≠ 0 := by positivity
  have e2 : I₂ = I₁ * R₁ / R₂ := by
    field_simp
    linarith
  rw [hI, e2]
  field_simp
  ring

/-- 41-05-02 3.B: the parallel combination is smaller than either resistor. -/
theorem parallel_lt_left (R₁ R₂ : ℝ) (hR₁ : 0 < R₁) (hR₂ : 0 < R₂) :
    R₁ * R₂ / (R₁ + R₂) < R₁ := by
  have hs : 0 < R₁ + R₂ := by positivity
  rw [div_lt_iff₀ hs]
  nlinarith [mul_pos hR₁ hR₁]

/-- 41-05-02 3.B: the series combination is at least four times the parallel one. -/
theorem series_ge_four_parallel (R₁ R₂ : ℝ) (hR₁ : 0 < R₁) (hR₂ : 0 < R₂) :
    4 * (R₁ * R₂ / (R₁ + R₂)) ≤ R₁ + R₂ := by
  have hs : 0 < R₁ + R₂ := by positivity
  rw [← mul_div_assoc, div_le_iff₀ hs]
  nlinarith [sq_nonneg (R₁ - R₂)]

/-- 41-05-03 3.B: potential differences around a closed path add to zero. -/
theorem loop_rule_telescopes (Va Vb Vc Vd : ℝ) :
    (Vb - Va) + (Vc - Vb) + (Vd - Vc) + (Va - Vd) = 0 := by ring

/-- 41-05-03 3.D: the two-loop example has exactly one solution. -/
theorem two_loop_example (I₁ I₂ I₃ : ℝ)
    (hj : I₁ + I₂ = I₃)
    (hl : 12 - 2 * I₁ - 4 * I₃ = 0)
    (hr : 4 - 4 * I₂ - 4 * I₃ = 0) :
    I₁ = 5 / 2 ∧ I₂ = -(3 / 4) ∧ I₃ = 7 / 4 := by
  refine ⟨?_, ?_, ?_⟩ <;> linarith

/-- 41-05-03 3.D: power supplied by the two sources equals the power dissipated in the three resistors. -/
theorem two_loop_power :
    (12 : ℝ) * (5 / 2) + 4 * (-(3 / 4)) = 2 * (5 / 2) ^ 2 + 4 * (-(3 / 4)) ^ 2 + 4 * (7 / 4) ^ 2 := by
  norm_num

/-- 41-05-03 3.D: general two-loop circuit. The junction potential is the conductance-weighted mean. -/
theorem two_loop_general (ε₁ ε₂ R₁ R₂ R₃ I₁ I₂ I₃ : ℝ)
    (h1 : 0 < R₁) (h2 : 0 < R₂) (h3 : 0 < R₃)
    (hj : I₁ + I₂ = I₃)
    (hl : ε₁ - R₁ * I₁ - R₃ * I₃ = 0)
    (hr : ε₂ - R₂ * I₂ - R₃ * I₃ = 0) :
    R₃ * I₃ = (ε₁ / R₁ + ε₂ / R₂) / (1 / R₁ + 1 / R₂ + 1 / R₃) := by
  have hD : 0 < R₁ * R₂ + R₂ * R₃ + R₁ * R₃ := by positivity
  have e1 : I₁ = (ε₁ - R₃ * I₃) / R₁ := by field_simp; linarith
  have e2 : I₂ = (ε₂ - R₃ * I₃) / R₂ := by field_simp; linarith
  have e3 : I₃ = (ε₁ * R₂ + ε₂ * R₁) / (R₁ * R₂ + R₂ * R₃ + R₁ * R₃) := by
    rw [eq_div_iff hD.ne']
    have := hj
    rw [e1, e2] at this
    field_simp at this
    linarith
  rw [e3]
  field_simp
  ring

/-- 41-05-03 3.E: with no current through the detector, the two dividers of a Wheatstone bridge
give equal mid-point potentials exactly when `R₁ Rₓ = R₂ R₃`. -/
theorem wheatstone_balance (ε R₁ R₂ R₃ Rx : ℝ) (hε : ε ≠ 0)
    (h1 : 0 < R₁) (h2 : 0 < R₂) (h3 : 0 < R₃) (hx : 0 < Rx) :
    ε * (R₂ / (R₁ + R₂)) = ε * (Rx / (R₃ + Rx)) ↔ R₁ * Rx = R₂ * R₃ := by
  have ha : R₁ + R₂ ≠ 0 := by positivity
  have hb : R₃ + Rx ≠ 0 := by positivity
  constructor
  · intro h
    have h' := mul_left_cancel₀ hε h
    rw [div_eq_div_iff ha hb] at h'
    linarith
  · intro h
    congr 1
    rw [div_eq_div_iff ha hb]
    linarith

end CircuitNotes
