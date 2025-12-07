# Installer OR-Tools si nécessaire : pip install ortools

from ortools.constraint_solver import routing_enums_pb2
from ortools.constraint_solver import pywrapcp

# Données du problème

# Positions fictives : (x, y) pour chaque point (camions + cuves)
locations = {
    'camion_1': (0, 0),
    'camion_2': (2, 1),
    'camion_3': (1, 3),
    'cuve_1': (5, 2),
    'cuve_2': (6, 6),
    'cuve_3': (8, 3),
}

camions = ['camion_1', 'camion_2', 'camion_3']
cuves = ['cuve_1', 'cuve_2', 'cuve_3']

# Distance Euclidienne
def compute_distance_matrix(locations_list):
    import math
    size = len(locations_list)
    matrix = []
    for i in range(size):
        row = []
        for j in range(size):
            x1, y1 = locations_list[i]
            x2, y2 = locations_list[j]
            distance = math.hypot(x2 - x1, y2 - y1)
            row.append(distance)
        matrix.append(row)
    return matrix

# Liste des points dans l'ordre camion1, camion2, camion3, cuve1, cuve2, cuve3
points = [locations[c] for c in camions + cuves]
distance_matrix = compute_distance_matrix(points)

# Création du routing

num_vehicles = len(camions)
depot = 0  

manager = pywrapcp.RoutingIndexManager(len(distance_matrix), num_vehicles, list(range(num_vehicles)))
routing = pywrapcp.RoutingModel(manager)

# Fonction de distance
def distance_callback(from_index, to_index):
    from_node = manager.IndexToNode(from_index)
    to_node = manager.IndexToNode(to_index)
    return int(distance_matrix[from_node][to_node] * 1000)  # convertir en int pour OR-Tools

transit_callback_index = routing.RegisterTransitCallback(distance_callback)
routing.SetArcCostEvaluatorOfAllVehicles(transit_callback_index)

# Options de recherche

search_parameters = pywrapcp.DefaultRoutingSearchParameters()
search_parameters.first_solution_strategy = routing_enums_pb2.FirstSolutionStrategy.PATH_CHEAPEST_ARC

# Résolution

solution = routing.SolveWithParameters(search_parameters)

# Affichage des résultats

if solution:
    for vehicle_id in range(num_vehicles):
        index = routing.Start(vehicle_id)
        route = []
        while not routing.IsEnd(index):
            node = manager.IndexToNode(index)
            if node >= num_vehicles:  # ignorer depot fictif
                route.append(cuves[node - num_vehicles])
            index = solution.Value(routing.NextVar(index))
        print(f"Camion {camions[vehicle_id]} -> {route}")
else:
    print("Aucune solution trouvée.")
