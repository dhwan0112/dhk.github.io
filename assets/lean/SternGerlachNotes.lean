import Mathlib

/-!
Formal checks for NOTE 46-08-01 (Stern-Gerlach experiment).
Section numbers refer to the note.
-/

open Real

namespace SternGerlachNotes

/-- 3.B.4: a constant force `F` acting on a mass `m` for the time `L / v`
moves it sideways by `F L² / (2 m v²)`. -/
theorem deflection_formula (F m v L : ℝ) (hm : m ≠ 0) (hv : v ≠ 0) :
    (1 / 2) * (F / m) * (L / v) ^ 2 = F * L ^ 2 / (2 * m * v ^ 2) := by
  field_simp

/-- 3.B.5: at the speed with `v² = 2kT/m` the deflection is `μ B' L² / (4kT)`. -/
theorem deflection_at_alpha (μ g L m k T v : ℝ) (hm : m ≠ 0) (hk : k ≠ 0) (hT : T ≠ 0)
    (hv : v ^ 2 = 2 * k * T / m) :
    μ * g * L ^ 2 / (2 * m * v ^ 2) = μ * g * L ^ 2 / (4 * k * T) := by
  rw [hv]
  field_simp
  ring

/-- 3.D.1: the deflection scales as `1 / v²`, so with `u = v / α` it is `z₀ / u²`. -/
theorem deflection_scaling (c α u : ℝ) (hα : α ≠ 0) (hu : u ≠ 0) :
    c / (u * α) ^ 2 = (c / α ^ 2) / u ^ 2 := by
  field_simp

/-- 3.D.3: with `w = 1 / s`, the deposit density `s⁻³ e^{-1/s} = w³ e^{-w}`
never exceeds its value `27 e⁻³` at `w = 3`, that is, at `s = 1/3`. -/
theorem beam_density_max (w : ℝ) (hw : 0 ≤ w) :
    w ^ 3 * Real.exp (-w) ≤ 27 * Real.exp (-3) := by
  have h1 : w / 3 ≤ Real.exp (w / 3 - 1) := by
    have := Real.add_one_le_exp (w / 3 - 1)
    linarith
  have h2 : (w / 3) ^ 3 ≤ (Real.exp (w / 3 - 1)) ^ 3 :=
    pow_le_pow_left₀ (by positivity) h1 3
  have h3 : (Real.exp (w / 3 - 1)) ^ 3 = Real.exp w * Real.exp (-3) := by
    rw [← Real.exp_natCast_mul, ← Real.exp_add]
    congr 1
    push_cast
    ring
  rw [h3] at h2
  have h5 : Real.exp w * Real.exp (-w) = 1 := by
    rw [← Real.exp_add]
    simp
  have ew : 0 < Real.exp (-w) := Real.exp_pos _
  have h6 : w ^ 3 ≤ 27 * (Real.exp w * Real.exp (-3)) := by nlinarith [h2]
  calc w ^ 3 * Real.exp (-w)
      ≤ 27 * (Real.exp w * Real.exp (-3)) * Real.exp (-w) :=
        mul_le_mul_of_nonneg_right h6 ew.le
    _ = 27 * Real.exp (-3) * (Real.exp w * Real.exp (-w)) := by ring
    _ = 27 * Real.exp (-3) := by rw [h5]; ring

/-- 3.F.3: the Landé factor. -/
noncomputable def lande (J L S : ℝ) : ℝ :=
  1 + (J * (J + 1) + S * (S + 1) - L * (L + 1)) / (2 * J * (J + 1))

/-- 3.F.3: with no orbital angular momentum (`L = 0`, `J = S`) the factor is 2. -/
theorem lande_spin_only (S : ℝ) (hS : 0 < S) : lande S 0 S = 2 := by
  unfold lande
  have h : S + 1 ≠ 0 := by linarith
  have h' : S ≠ 0 := hS.ne'
  field_simp
  ring

/-- 3.F.4: thallium, ²P₁/₂. -/
theorem lande_Tl : lande (1 / 2) 1 (1 / 2) = 2 / 3 := by
  unfold lande
  norm_num

/-- 3.F.4: oxygen, ³P₂. -/
theorem lande_O : lande 2 1 1 = 3 / 2 := by
  unfold lande
  norm_num

/-- 3.H.2: the two probabilities add to one. -/
theorem prob_sum (θ : ℝ) : cos (θ / 2) ^ 2 + sin (θ / 2) ^ 2 = 1 :=
  cos_sq_add_sin_sq (θ / 2)

/-- 3.H.3: the mean of `±1` with these probabilities is `cos θ`. -/
theorem mean_outcome (θ : ℝ) : cos (θ / 2) ^ 2 - sin (θ / 2) ^ 2 = cos θ := by
  have h := Real.cos_two_mul (θ / 2)
  have h2 := Real.sin_sq_add_cos_sq (θ / 2)
  rw [show 2 * (θ / 2) = θ by ring] at h
  linarith

/-- 3.G.4: an analyser at right angles gives each outcome half of the time. -/
theorem prob_right_angle : cos (π / 2 / 2) ^ 2 = 1 / 2 := by
  rw [show π / 2 / 2 = π / 4 by ring, Real.cos_pi_div_four, div_pow, Real.sq_sqrt (by norm_num)]
  norm_num

/-- 3.H.1: `(cos(θ/2), sin(θ/2))` is unchanged by the matrix of `n · σ`,
`n = (sin θ, 0, cos θ)`: first component. -/
theorem spin_up_along_n_fst (θ : ℝ) :
    cos θ * cos (θ / 2) + sin θ * sin (θ / 2) = cos (θ / 2) := by
  have h := Real.cos_sub θ (θ / 2)
  rw [show θ - θ / 2 = θ / 2 by ring] at h
  linarith

/-- 3.H.1: second component. -/
theorem spin_up_along_n_snd (θ : ℝ) :
    sin θ * cos (θ / 2) - cos θ * sin (θ / 2) = sin (θ / 2) := by
  have h := Real.sin_sub θ (θ / 2)
  rw [show θ - θ / 2 = θ / 2 by ring] at h
  linarith

def σx : Matrix (Fin 2) (Fin 2) ℂ := !![0, 1; 1, 0]
def σy : Matrix (Fin 2) (Fin 2) ℂ := !![0, -Complex.I; Complex.I, 0]
def σz : Matrix (Fin 2) (Fin 2) ℂ := !![1, 0; 0, -1]

/-- 3.G.2: each Pauli matrix squares to the identity. -/
theorem pauli_sq : σx * σx = 1 ∧ σy * σy = 1 ∧ σz * σz = 1 := by
  refine ⟨?_, ?_, ?_⟩ <;>
    · ext i j
      fin_cases i <;> fin_cases j <;> simp [σx, σy, σz, Matrix.mul_apply, Fin.sum_univ_two]

/-- 3.G.2: `σx σz = -σz σx`, so the two measurements do not commute. -/
theorem pauli_xz_anticommute : σx * σz = -(σz * σx) := by
  ext i j
  fin_cases i <;> fin_cases j <;> simp [σx, σz, Matrix.mul_apply, Fin.sum_univ_two]

/-- 3.G.2: `σx σy - σy σx = 2i σz`. -/
theorem pauli_commutator : σx * σy - σy * σx = (2 * Complex.I) • σz := by
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp [σx, σy, σz] <;> ring

end SternGerlachNotes
