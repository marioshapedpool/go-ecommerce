# To do (Junio 27)

## Julio 29

- [ x ] Pagination bug
- [ ] Filter, search by, etc.
  - [ x ] Brand
  - [ x ] Prirce (on-time, debounce)
  - [ x ] Gender1
- [ x ] Sistema de favoritos
  - [ x ] Create user_favorites table
  - [ x ] Create indexes to optimizes search
  - [ x ] Crear favorites column in user model (+user dto)
  - [ x ] Create controller, service, repo to handle (AddFavorite(fragrance_id), RemoveFavorite(fragrance_id))
  - [ x ] Handle user feedback in frontend (?)
- [ ] Añadirle reviews, usuario puede crear reviews
- [ ] Añadir descripción a los productos, familias
- [ ] Śección de más vendidos, nuevos lanzamientos
- [ ] Rutas básicas de términos y condiciones, etc
- [ ] Double fetch to user in /profile page

# bugs

- [ ] Cuando se navega, siempre enseña el footer hacia arriba, debe ser al revés, al menos cuando no se navega de vuelta al home.

# features

- [ ] Checar que el order no rebase tanto el texto (max 3, luego poner "...")
- [ ] Handlear que si está pendiente el pago, hacer que vuelva a dar click para llevarlo a MP
- [ ] Mostrar después de la orden creada, un mensaje para que pueda pagar cuando el lo desee con un click, no llevarlo directo a MP
- [ ] Implementar que la búsqueda default sea lo más vendido + otras búsquedas default (checar si por backend o frontend)
- [ ] Añadir una search bar similar a la de admin
- [ ] Hacer que funcione el newsletter
- [ ] Buscar cómo hanldear mejor los html templates

- [ x ] Verifica que el product_id existe antes de procesar
- [ ] Crear stock en fragancias, checar si hay stock al crear order
- [ x ] Verifica que el user_id corresponde con la sesión/JWT
- [ x ] Calcula el unit_price desde la DB, no lo tomes del JSON
- [ x ] Calcula el total_amount tú mismo en backend

- [ x ] Crear el field de recomendation
- [ x ] Crear el field inputs [] array desde el usuario
- [ x ] Crear el controller getRecommendation()
- [ x ] Llamar la api de o4-mini en el service
- [ x ] Poner la respuesta en el field del user, userDTO e incluirla al solicitarla

- [ x ] Create 25 products

# Priorities

- 🔐 Validación de órdenes Seguridad, integridad, antifraude
- Globalización de errores
- 🧪 Tests unitarios / servicios Estabilidad, refactor seguro
- 🛡️ Middleware de errores Seguridad
- 🧑‍🔬 TDD (opcional) Buena práctica desarrollo
- ☁️ Deploy / CI (después) Una vez que sea estable
