# Búsqueda binaria de palabras

Para esta tarea utilice 2 componentes y App:
- En SearchForm es donde se hace la busqueda binaria.
- Results muestra los resultados de la busqueda.
- App contiene la estructura de todo el sistema (une los dos componentes mencionados).

## Como funciona la búsqueda binaria:
1. Se separa el párrafo en un array de palabras (words = text.split(/\s+/)).
2. Se ordena el array alfabéticamente (words.sort()), ya que la búsqueda binaria requiere un array ordenado.
3. Se inicializan tres variables:
   - left: índice inicial del array
   - right: índice final del array
   - mid: índice del medio del array
4. Se compara la palabra del medio (words[mid]) con la palabra buscada:
   - Si coinciden = se guardan todas las posiciones de esa palabra en el array.
   - Si la palabra del medio es menor = se busca en la mitad derecha (left = mid + 1).
   - Si la palabra del medio es mayor = se busca en la mitad izquierda (right = mid - 1).
5. El resultado se envía al componente principal mediante la función (alBuscar).

Nota: No pude hacer que al momento de buscar la palabra e indicar la posicion de la palabra indique el la posicion real y no la de la posicion que tiene la palbara en el array ordenado alfabeticamente.
