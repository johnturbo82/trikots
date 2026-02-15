module.exports = {
    extends: ["stylelint-config-standard"],
    plugins: ["stylelint-order"],
    rules: {
        "rule-empty-line-before": [
            "always",
            {
                except: ["first-nested"],
                ignore: ["after-comment"],
            },
        ],
        "order/properties-alphabetical-order": true,
    },
};
