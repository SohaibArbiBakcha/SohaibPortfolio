import React, { Component } from "react"
import Layout from "../components/Layout"
import PageBanner from "../components/PageBanner"
import FeaturedProjects from "../components/Project/FeaturedProjects"
import SEO from "../components/SEO"

export default class project extends Component {
  render() {
    return (
      <Layout>
        <SEO title="Projects" />
        <PageBanner label="// what i've built" title="Projects" />
        <FeaturedProjects showHeader={false} />
      </Layout>
    )
  }
}
