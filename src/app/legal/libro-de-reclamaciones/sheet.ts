export const provider = "Futiana · RUC 10774204461";
export const address = "Av. Urbanización Ernesto Gunther, Cusco, Cusco, Perú";
export const labels = {
  name: "Nombres y apellidos",
  document: "Tipo y número de documento de identidad",
  address: "Domicilio",
  phone: "Teléfono",
  email: "Correo electrónico",
  minor: "Consumidor menor de edad",
  guardian: "Nombre del padre, madre o representante",
  guardianAddress: "Domicilio del representante",
  guardianPhone: "Teléfono del representante",
  guardianEmail: "Correo electrónico del representante",
  item: "Bien contratado",
  description: "Descripción del producto o servicio",
  amount: "Monto reclamado y moneda, si corresponde",
  kind: "Tipo de reclamación",
  detail: "Detalle de lo ocurrido",
  request: "Pedido del consumidor",
  reply: "Medio de respuesta",
} as const;

export type Receipt = { code: string; text: string; emailed: boolean };
