import { WebpackConfiguration } from "webpack-dev-server";
import { BuildOptions } from "./types/types";

import { buildDevServer } from './buildDevServer';
import { buildLoaders } from "./buildLoaders";
import { buildPlugins } from "./buildPlugins";
import { buildResolvers } from "./buildResolvers";

export function buildWebpack(options: BuildOptions): WebpackConfiguration {
    const isDev = options.mode === 'development';

    return {
        mode: options.mode ?? 'development',
        entry: options.paths.entry,
        output: {
            path: options.paths.output,
            filename: '[name].[contenthash].js',
            clean: true,
            publicPath: isDev ? '/' : '/Iskra/'
        },
        plugins: buildPlugins(options),
        module: {
            rules: buildLoaders(options),
        },
        resolve: buildResolvers(options),
        devServer: isDev ? buildDevServer(options) : undefined
    };
}