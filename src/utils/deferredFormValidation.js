/**
 * Attaches deferred form validation (:user-invalid + WeakMap fallback)
 * and synchronizes aria-invalid and dynamic data-error aria-describedby IDs.
 * @param {HTMLFormElement|null} formEl
 * @returns {() => void} cleanup function
 */
export function attachDeferredFormValidation(formEl) {
  if (!formEl || typeof CSS === 'undefined') {
    return () => {}
  }

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)')
  const dirtyState = new WeakMap()

  const syncAriaDescribedBy = (el, showError) => {
    const errorId = el?.dataset?.error
    if (!errorId) return
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId)
    if (showError) ids.push(errorId)
    if (ids.length > 0) {
      el.setAttribute('aria-describedby', ids.join(' '))
    } else {
      el.removeAttribute('aria-describedby')
    }
  }

  const controls = formEl.querySelectorAll('input, select, textarea')
  controls.forEach((el) => {
    if (el.type === 'checkbox' || el.type === 'radio') return
    if (!el.hasAttribute('aria-invalid')) {
      el.setAttribute('aria-invalid', 'false')
    }
  })

  if (supportsUserInvalid) {
    const syncNative = (el) => {
      if (!el?.matches?.('input, select, textarea')) return
      if (el.type === 'checkbox' || el.type === 'radio') return
      try {
        const isInvalid = el.matches(':user-invalid')
        el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false')
        syncAriaDescribedBy(el, isInvalid)
      } catch {
        // Ignore on unsupported engines
      }
    }

    const onBlur = (e) => syncNative(e.target)
    const onInput = (e) => {
      if (e.target?.getAttribute?.('aria-invalid') === 'true') {
        syncNative(e.target)
      }
    }
    const onInvalid = (e) => syncNative(e.target)
    const onReset = () => {
      setTimeout(() => {
        formEl.querySelectorAll('input, select, textarea').forEach((el) => {
          if (el.type === 'checkbox' || el.type === 'radio') return
          el.setAttribute('aria-invalid', 'false')
          syncAriaDescribedBy(el, false)
        })
      }, 0)
    }

    formEl.addEventListener('blur', onBlur, true)
    formEl.addEventListener('input', onInput)
    formEl.addEventListener('invalid', onInvalid, true)
    formEl.addEventListener('reset', onReset, true)

    return () => {
      formEl.removeEventListener('blur', onBlur, true)
      formEl.removeEventListener('input', onInput)
      formEl.removeEventListener('invalid', onInvalid, true)
      formEl.removeEventListener('reset', onReset, true)
    }
  }

  const updateFallbackState = (input) => {
    if (input.type === 'checkbox' || input.type === 'radio') return
    const isValid = input.validity?.valid ?? true
    input.classList.toggle('user-invalid-fallback', !isValid)
    input.classList.toggle('user-valid-fallback', isValid)
    input.setAttribute('aria-invalid', isValid ? 'false' : 'true')
    syncAriaDescribedBy(input, !isValid)
  }

  const handleFallbackEvent = (event) => {
    const input = event.target
    if (event.type === 'reset') {
      const formControls = formEl.elements || []
      for (const control of formControls) {
        dirtyState.delete(control)
        control.classList?.remove('user-invalid-fallback', 'user-valid-fallback')
        if (control.matches?.('input, select, textarea') && control.type !== 'checkbox' && control.type !== 'radio') {
          control.setAttribute('aria-invalid', 'false')
          syncAriaDescribedBy(control, false)
        }
      }
      return
    }
    if (!input?.checkValidity || input.type === 'checkbox' || input.type === 'radio') return

    if (event.type === 'invalid') {
      dirtyState.set(input, { hasInteracted: true, hasBlurred: true })
      updateFallbackState(input)
      return
    }

    if (event.type === 'input' || event.type === 'change') {
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false }
      state.hasInteracted = true
      dirtyState.set(input, state)
      if (state.hasBlurred) updateFallbackState(input)
    } else if (event.type === 'blur') {
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false }
      state.hasBlurred = true
      dirtyState.set(input, state)
      if (state.hasInteracted) updateFallbackState(input)
    }
  }

  formEl.addEventListener('blur', handleFallbackEvent, true)
  formEl.addEventListener('input', handleFallbackEvent)
  formEl.addEventListener('change', handleFallbackEvent)
  formEl.addEventListener('invalid', handleFallbackEvent, true)
  formEl.addEventListener('reset', handleFallbackEvent, true)

  return () => {
    formEl.removeEventListener('blur', handleFallbackEvent, true)
    formEl.removeEventListener('input', handleFallbackEvent)
    formEl.removeEventListener('change', handleFallbackEvent)
    formEl.removeEventListener('invalid', handleFallbackEvent, true)
    formEl.removeEventListener('reset', handleFallbackEvent, true)
  }
}
