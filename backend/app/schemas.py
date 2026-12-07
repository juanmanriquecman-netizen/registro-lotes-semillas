from pydantic import BaseModel, Field, field_validator


class LoteCrear(BaseModel):
    cultivo: str = Field(min_length=1, max_length=100)
    area_m2: float = Field(gt=0)
    descripcion: str = Field(min_length=1)
    cantidad: int = Field(gt=0)

    @field_validator("cultivo")
    @classmethod
    def validar_cultivo(cls, valor):
        valor = valor.strip()
        if not valor:
            raise ValueError("El cultivo es obligatorio")
        return valor


class Lote(LoteCrear):
    id: int