from fastapi import FastAPI, HTTPException

from .db import conectar
from .schemas import Lote, LoteCrear

app = FastAPI(title="API de lotes de semillas")


@app.get("/api/lotes", response_model=list[Lote])
def listar_lotes():
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("""
            SELECT id, cultivo, area_m2, descripcion, cantidad
            FROM lotes_semillas
            ORDER BY id
        """)
        return cursor.fetchall()


@app.post("/api/lotes", response_model=Lote, status_code=201)
def crear_lote(datos: LoteCrear):
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute(
            """
            INSERT INTO lotes_semillas
                (cultivo, area_m2, descripcion, cantidad)
            VALUES (%s, %s, %s, %s)
            """,
            (datos.cultivo, datos.area_m2, datos.descripcion, datos.cantidad),
        )
        lote = Lote(id=cursor.lastrowid, **datos.model_dump())
        conexion.commit()
        return lote


@app.delete("/api/lotes/{lote_id}")
def eliminar_lote(lote_id: int):
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute(
            "DELETE FROM lotes_semillas WHERE id = %s",
            (lote_id,),
        )
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Lote no encontrado")

        conexion.commit()
        return {"mensaje": "Lote eliminado correctamente"}