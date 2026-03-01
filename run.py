from backend.app import create_app, db

app = create_app()


if __name__ == '__main__':
    with app.app_context():
        db.create_all()  # This creates your .db file automatically

        print(app.url_map)
    app.run(debug=True, port=5000)