
export function home(req, res) {
    var images = [];
    res.render("auth/home", { images });
}

