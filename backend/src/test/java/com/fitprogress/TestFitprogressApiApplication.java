package com.fitprogress;

import org.springframework.boot.SpringApplication;

public class TestFitprogressApiApplication {

	public static void main(String[] args) {
		SpringApplication.from(FitprogressApiApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
