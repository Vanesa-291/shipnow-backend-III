// Error del Repository cuando MongoDB rechaza un email repetido.
// Solo avisa qué pasó: no sabe nada de HTTP. Qué código responder lo decide el Service.
export class DuplicateEmailError extends Error {
  constructor(message = 'Email duplicado') {
    super(message);
    this.name = 'DuplicateEmailError';
  }
}
