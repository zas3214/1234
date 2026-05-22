
CREATE TABLE destinations (
    destination_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    country TEXT NOT NULL,
    region TEXT,
    description TEXT,
    average_cost REAL,
    best_season TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO destinations (name, country, region, description, average_cost, best_season)
VALUES
('Kyoto', 'Japan', 'Kansai', 'A historic cultural city perfect for cherry blossoms and traditional tea ceremonies.', 2200.00, 'Spring'),
('Paris', 'France', 'Île-de-France', 'The city of romance, ideal for museums, dining, and Seine river cruises.', 2800.00, 'Autumn'),
('Dali', 'China', 'Yunnan', 'A scenic town by Erhai Lake, great for relaxation and photography.', 1300.00, 'Summer');
