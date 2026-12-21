import Mathlib

namespace NotesProsePilot

theorem train_ball : ((0.6 : ℝ) + 0.6) / (1 + 0.6 * 0.6) = 15 / 17 := by norm_num

theorem train_ball_rounded : |(15 : ℝ) / 17 - 0.882| < 0.0005 := by
  rw [abs_lt]; constructor <;> norm_num

theorem train_ball_below_c : (15 : ℝ) / 17 < 1 := by norm_num

theorem positive_root (A c v : ℝ) (hA : 0 < A) (hc : 0 < c) (hv : v ^ 2 < c ^ 2)
    (h : A ^ 2 * (c ^ 2 - v ^ 2) = c ^ 2) : A = c / Real.sqrt (c ^ 2 - v ^ 2) := by
  have hd : 0 < c ^ 2 - v ^ 2 := by linarith
  have hs : 0 < Real.sqrt (c ^ 2 - v ^ 2) := Real.sqrt_pos.mpr hd
  rw [eq_div_iff hs.ne']
  have h2 : (A * Real.sqrt (c ^ 2 - v ^ 2)) ^ 2 = c ^ 2 := by
    rw [mul_pow, Real.sq_sqrt hd.le]; exact h
  have hp : 0 < A * Real.sqrt (c ^ 2 - v ^ 2) := mul_pos hA hs
  nlinarith [sq_nonneg (A * Real.sqrt (c ^ 2 - v ^ 2) - c), sq_nonneg (A * Real.sqrt (c ^ 2 - v ^ 2) + c)]

theorem drift_below_tenth_mm : (9.36e-5 : ℝ) < 1e-4 := by norm_num

end NotesProsePilot
