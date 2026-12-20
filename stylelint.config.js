// Checks the SCSS files for mistakes Prettier doesn't look for: unknown or
// duplicate properties, invalid values, redundant shorthands and so on.
// Prettier still owns the layout.
export default {
    extends: ['stylelint-config-standard-scss'],
    rules: {
        // The build has no Autoprefixer, so the few prefixes Safari still
        // needs are written by hand.
        'property-no-vendor-prefix': null,
        // `min-width` and `max-width` work in older Safari, where the newer
        // `width >=` range syntax doesn't.
        'media-feature-range-notation': 'prefix',
        // Chained :not()s, as in the Bootstrap rules copied into _reset.scss.
        // Merging them into one :not(a, b) would lower their specificity.
        'selector-not-notation': 'simple',
        // Blank lines and line breaks are layout, which Prettier and the
        // writer decide. Prettier breaks long calc() lines after an operator.
        'at-rule-empty-line-before': null,
        'rule-empty-line-before': null,
        'scss/double-slash-comment-empty-line-before': null,
        'scss/dollar-variable-empty-line-before': null,
        'scss/operator-no-newline-after': null,
    },
};
