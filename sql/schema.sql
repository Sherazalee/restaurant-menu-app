CREATE TABLE IF NOT EXISTS menu_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name varchar(100) NOT NULL CHECK (char_length(btrim(name)) > 0),
  price numeric(8, 2) NOT NULL CHECK (price BETWEEN 0.01 AND 999999.99),
  description varchar(500) NOT NULL CHECK (char_length(btrim(description)) > 0)
);
