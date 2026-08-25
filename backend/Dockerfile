FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY Host/Host.csproj Host/
COPY Modules/Order.Endpoints/Order.Endpoints.csproj Modules/Order.Endpoints/
COPY Modules/Order.Application/Order.Application.csproj Modules/Order.Application/
COPY Modules/Order.Domain/Order.Domain.csproj Modules/Order.Domain/
COPY Modules/Order.Infrastructure/Order.Infrastructure.csproj Modules/Order.Infrastructure/
RUN dotnet restore Host/Host.csproj

COPY . .
RUN dotnet publish Host/Host.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 8080
ENTRYPOINT ["dotnet", "Host.dll"]
